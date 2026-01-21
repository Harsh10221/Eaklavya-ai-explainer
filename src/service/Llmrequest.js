import { GoogleGenerativeAI, SchemaType } from "@google/generative-ai";
// import "dotenv/config";

// Initialize with environment variable
const genAI = new GoogleGenerativeAI("AIzaSyCfxQH4LlBMX4sGwsJe-xKKzPlxzvnTLYw");
// const genAI = new GoogleGenAI(process.env.GEMINI_API_KEY);

// Define the schema to force the JSON structure
const schema = {
  description: "A structured educational response with a quiz",
  type: SchemaType.OBJECT,
  properties: {
    breakdown: {
      type: SchemaType.ARRAY,
      items: { type: SchemaType.STRING },
      description: "Step-by-step breakdown of the concept"
    },
    workedExample: {
      type: SchemaType.OBJECT,
      properties: {
        scenario: { type: SchemaType.STRING },
        formula: { type: SchemaType.STRING },
        steps: { type: SchemaType.ARRAY, items: { type: SchemaType.STRING } }
      },
      required: ["scenario", "formula", "steps"]
    },
    quiz: {
      type: SchemaType.OBJECT,
      properties: {
        question: { type: SchemaType.STRING },
        options: { type: SchemaType.ARRAY, items: { type: SchemaType.STRING } },
        correctIndex: { type: SchemaType.NUMBER },
        explanation: { type: SchemaType.STRING },
        wrongExplanations: { type: SchemaType.ARRAY, items: { type: SchemaType.STRING } }
      },
      required: ["question", "options", "correctIndex", "explanation", "wrongExplanations"]
    }
  },
  required: ["breakdown", "workedExample", "quiz"]
};

export async function sendRequest(topic) {
  const model = genAI.getGenerativeModel({
    model: "gemini-2.5-flash", // Or "gemini-2.0-flash"
    generationConfig: {
      responseMimeType: "application/json",
      responseSchema: schema,
    },
  });

  console.log("This is user prompt",topic)

  const prompt = "Explain how backpropagation works in neural networks.";
  
  const result = await model.generateContent(topic);
  const responseText = result.response.text();
  
  // Parse the string into a real JSON object
  const data = JSON.parse(responseText);
  return data;
  
  console.log(JSON.stringify(data, null, 2));
}

sendRequest();