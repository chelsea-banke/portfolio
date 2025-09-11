import { useEffect, useState } from "react"
import emailjs from "@emailjs/browser"

export const Contact = ()=>{

    const [name, setName] = useState('')
    const [contact, setContact] = useState('')
    const [message, setMessage] = useState('')
    const [sending, setSending] = useState(false)

    useEffect(()=>{emailjs.init(import.meta.env.VITE_EMAIL_KEY)}, [])

    const sendMail = async (e)=>{
        e.preventDefault()
        console.log(name, contact, message);
        console.log(import.meta.env.VITE_EMAIL_KEY);
        setSending(true)
        
        await emailjs.send('gmail_service', 'contact_template', {
            sender: `${name}: ${contact}`,
            message: message,
            recipient: 'Banke'
        }).then(results=>{
            console.log(results)
            setModalDisplay('success')
        })
        .catch(error=>{
            console.log(error)
        }).
        finally(()=>{
            setName('')
            setContact('')
            setMessage('')
            setSending(false)
        })
    }

    return (
        <section className="h-screen w-full flex" id="contact">
            <div className="w-1/3 bg-app-gray h-full pt-40 pl-28 text-white relative max-[1000px]:pl-10 max-[400px]:hidden">
                <h2 className="text-right mr-5 text-5xl font-semibold max-[900px]:text-3xl max-[700px]:text-2xl">Get In</h2>
                <p className="mt-2 mr-5 text-lg font-light text-justify font-mono max-[900px]:text-xs max-[700px]:text-left">
                    Ready to start a project or just want to say hello? Reach out and let's connect! 
                    Whether you have a question, want to collaborate, or simply want to chat about new ideas. <br/>looking 
                    forward to hearing from you and exploring how we can work together to create something amazing!
                </p>
                {/* <img src="abstract-2.png" alt="" className="w-100 absolute top-40 right-[-250px]" /> */}
            </div>
            <form className="flex-1 pl-5 bg-app-yellow h-full pt-40 relative flex flex-col justify-between" action="" onSubmit={(e)=>sendMail(e)}>
                <div className="max-[700px]:text-sm">
                    <h2 className="text-left text-5xl font-semibold max-[900px]:text-3xl  max-[700px]:text-2xl"> <span className="hidden max-[400px]:inline" >Get In</span> Touch</h2>
                    <p className="font-mono mt-3"> <b> Tel:</b> (+237) 680-717-839</p>
                    <p className="font-mono"> <b> Email:</b> bankechelsea@gmail.com</p>
                </div>
                {/* <img src="black-rect.png" alt="" className="absolute top-28 right-0" /> */}
                <div className="w-[50%] h-[200px] dotted-bg absolute right-0 top-20  max-[700px]:top-0" />
                <div className="w-full border border-app-gray p-5 h-full mt-10 max-[900px]:text-sm">
                    <div className="flex gap-x-5 max-[700px]:flex-col gap-y-5">
                        <div className="w-[44%] flex flex-col gap-y-5 max-[700px]:w-full">
                            <div className="flex flex-col gap-y-2">
                                <label htmlFor="">How Shoul I Call You?</label>
                                <input type="text" className="p-2" placeholder="John Doe" value={name} onChange={e => setName(e.target.value)} />
                            </div>
                            <div className="flex flex-col gap-y-2">
                                <label htmlFor="">How Can I Contact You?</label>
                                <input type="text" className="p-2" placeholder="Email or Tel" value={contact} onChange={e => setContact(e.target.value)} />
                            </div>
                        </div>
                        <textarea name="" id="" className="flex-1 h-fit p-3 pb-2" rows={6} placeholder="Write Your Message..." value={message} onChange={e => setMessage(e.target.value)}></textarea>
                    </div>
                    <button className="bg-app-gray text-white px-5 py-2 mt-5 float-right w-[53.5%]  max-[700px]:w-full" type="submit">
                        {sending ? "Sending Message..." : "Send Message"}
                    </button>
                </div>
            </form>
        </section>
    )
}