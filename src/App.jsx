import { useEffect, useState } from 'react'
import * as webllm from "@mlc-ai/web-llm";
import './app.css'

function App() {
  const [count, setCount] = useState(0)
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    // { role: "system", content: "You are an helpful assistant that can help me with my tasks" },
    // // { role: "user", content: " Hello, how are you?" },
    // // { role: "tool", content: "I'm doing well, thank you! How can I assist you today?" },
    // // { role: "user", content: "What's your name?" },
    // { role: "tool", content: "I'm an AI language model created by OpenAI. I don't have a personal name, but you can call me ChatGPT!" },
    // { role: "user", content: "What can you do?" },
    // { role: "tool", content: "I can assist with a wide range of tasks, including answering questions, providing explanations, generating text, and more. How can I help you today?" }
  ])
  const [engine, setEngine] = useState(null);


  useEffect(()=> {
    const selectedModel = "Llama-3.1-8B-Instruct-q4f32_1-MLC";
    webllm.CreateMLCEngine(
      selectedModel, {
      initProgressCallback:(initProgress)=>{
        console.log("initProgress", initProgress);
      }
    }).then(engine => {
      setEngine(engine)
    })
  }, [])

async function sendMessageToLlm() {

  const tempMessages = [...messages]
  tempMessages.push({
    role: "user",
    content: input
  })

  setMessages(tempMessages)
  setInput("")
  

  engine.chat.completions.create({
    messages: tempMessages,
  }).then((reply)=>{
    
    console.log("reply", reply);
    const text = reply.choices[0].message.content;
    
    setMessages([...tempMessages, {
      role: "tool",
      content: text
    }])
    
  })
  
}

  return (
    <main>
      <section>
        <div className='conversation-area'>

          <div className="messages">
            {
              messages.filter(message=>message.role!=="system").map((message, index) => {
                return (
                  <div className={`message ${message.role}`} key={index}>
                    {message.content}
                  </div>
                )
              })
            }
          </div>

          <div className='input-area'>
            <input
            onChange ={(e)=>{
              setInput(e.target.value)
            }}

            type="text" placeholder='Message LLM' />
            <button
            onClick={()=>{
              sendMessageToLlm()}}
              className='send-button'
            >Send</button>
          </div>

        </div>
      </section>
    </main>
  )
}

export default App
