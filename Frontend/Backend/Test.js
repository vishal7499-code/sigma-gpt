import getGeminiAPIResponse from "./utils/Gemini.js"; //  Fixed!
const test = await getGeminiAPIResponse("what is 2*8 ?");
console.log(test);