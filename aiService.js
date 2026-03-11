const axios = require("axios")

exports.generateSummary = async (data) => {

  const prompt = `
Analyze the following sales data and create a short executive summary.

Sales Data:
${JSON.stringify(data)}
`

  try {

    const response = await axios.post(
      "https://api.groq.com/openai/v1/chat/completions",
      {
     model: "llama3-8b-8192",
        messages: [
          {
            role: "user",
            content: prompt
          }
        ],
        temperature: 0.7,
        max_tokens: 300
      },
      {
        headers: {
          "Authorization": `Bearer ${process.env.GROQ_API_KEY}`,
          "Content-Type": "application/json"
        }
      }
    )

    return response.data.choices[0].message.content

  } catch (error) {

  if (error.response) {
    console.log("Groq Error:", error.response.data)
  } else {
    console.log("Error:", error.message)
  }

  throw error
}

  }
