/*
 * ESP32 Sensor Data Sender for AgriAdvisor
 * 
 * This code connects an ESP32 to WiFi and sends sensor data (Soil Moisture, Temp, Humidity)
 * to the Node.js backend via HTTP POST.
 * 
 * HARDWARE REQUIRED:
 * - ESP32 Development Board
 * - DHT11/DHT22 (Temperature & Humidity)
 * - Soil Moisture Sensor (Analog or Digital)
 * 
 * LIBRARIES NEEDED (Install via Arduino Library Manager):
 * - DHT sensor library by Adafruit
 * - Adafruit Unified Sensor
 */

#include <WiFi.h>
#include <HTTPClient.h>
#include <DHT.h>

// ==========================================
// CONFIGURATION - UPDATE THESE LINES
// ==========================================

const char* ssid = "YOUR_WIFI_SSID";          // Enter your WiFi Name
const char* password = "YOUR_WIFI_PASSWORD";  // Enter your WiFi Password

// Backend URL
// IMPORTANT: Replace 'YOUR_PC_IP' with your computer's local IP address (e.g., 192.168.1.10)
// Do not use 'localhost' because the ESP32 is a separate device.
const char* serverUrl = "http://YOUR_PC_IP:5000/api/sensors"; 

// Pin Definitions
#define DHTPIN 4       // Digital pin connected to the DHT sensor
#define DHTTYPE DHT11  // DHT 11 (or change to DHT22)
#define SOIL_PIN 34    // Analog pin for Soil Moisture Sensor

// ==========================================

DHT dht(DHTPIN, DHTTYPE);

void setup() {
  Serial.begin(115200);
  dht.begin();
  
  // Connect to WiFi
  WiFi.begin(ssid, password);
  Serial.println("Connecting to WiFi");
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }
  Serial.println("");
  Serial.print("Connected to WiFi network with IP Address: ");
  Serial.println(WiFi.localIP());
}

void loop() {
  // Check WiFi connection status
  if(WiFi.status() == WL_CONNECTED){
    HTTPClient http;
    
    // 1. Read Sensors
    float humidity = dht.readHumidity();
    float temperature = dht.readTemperature();
    
    // Read Soil Moisture (Map generic analog value 0-4095 to 0-100%)
    // Adjust mapping based on your specific sensor calibration
    int soilRaw = analogRead(SOIL_PIN);
    // Note: Capacitive sensors usually read distinct values for air vs water.
    // Example: Air ~3000, Water ~1500. Lower value = Higher moisture.
    // This is a simplified inversion. Calibrate for your sensor!
    float soilMoisture = map(soilRaw, 4095, 1500, 0, 100); 
    if (soilMoisture < 0) soilMoisture = 0;
    if (soilMoisture > 100) soilMoisture = 100;

    // Check if any reads failed
    if (isnan(humidity) || isnan(temperature)) {
      Serial.println("Failed to read from DHT sensor!");
      return;
    }

    // 2. Create JSON Payload
    // Format: {"soilMoisture": 45.5, "temperature": 28.0, "humidity": 60.0}
    String jsonPayload = "{";
    jsonPayload += "\"soilMoisture\": " + String(soilMoisture) + ",";
    jsonPayload += "\"temperature\": " + String(temperature) + ",";
    jsonPayload += "\"humidity\": " + String(humidity);
    jsonPayload += "}";

    Serial.println("Sending Payload: " + jsonPayload);

    // 3. Send HTTP POST Request
    http.begin(serverUrl);
    http.addHeader("Content-Type", "application/json");
    
    int httpResponseCode = http.POST(jsonPayload);
    
    if (httpResponseCode > 0) {
      String response = http.getString();
      Serial.println(httpResponseCode);
      Serial.println(response);
    } else {
      Serial.print("Error on sending POST: ");
      Serial.println(httpResponseCode);
    }
    
    http.end(); // Free resources
  } else {
    Serial.println("WiFi Disconnected");
  }

  // Wait 10 seconds before next reading
  delay(10000);
}
