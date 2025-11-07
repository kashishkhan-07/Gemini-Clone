
//const apiKey = "AIzaSyDnSkaX8QH4A2mgK5OfuwPzDRbVOyTOeec";
// To run this code you need to install the following dependencies:
// npm install @google/genai mime
// npm install -D @types/node

 import {
  GoogleGenAI,
} from '@google/genai';

async function main(prompt) {
  const ai = new GoogleGenAI({
    apiKey: "AIzaSyDnSkaX8QH4A2mgK5OfuwPzDRbVOyTOeec",
  });
  const config = {
    thinkingConfig: {
      thinkingBudget: -1,
    },
    imageConfig: {
      imageSize: '1K',
    },
  };
  const model = 'gemini-2.5-flash';
  const contents = [
    {
      role: 'user',
      parts: [
        {
          text: prompt,
        },
      ],
    },
  ];

  const response = await ai.models.generateContentStream({
    model,
    config,
    contents,
  });
//   let fileIndex = 0;
//   for await (const chunk of response) {
//     console.log(chunk.text);
//    return response.text();
//   }
// }
let finalText = ""; // <-- response collect karne ke liye
  for await (const chunk of response) {
    if (chunk.text) {
      finalText += chunk.text; // har chunk ka text add karo
    }
  }

  console.log(finalText);
  return finalText; // <-- ye string tumhare context me render hogi
}
export default main;

