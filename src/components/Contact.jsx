
import React, { useState } from 'react';
import {motion} from 'framer-motion'






const Contact = () => {

const [showPopup, setShowPopup] = useState(false);
const [name, setName] = useState('');
const [email, setEmail] = useState('');
const [message, setMessage] = useState('');
const success = true;

  const handleSubmit = (e) => {
  e.preventDefault();

  if (!name || !email || !message) {
    alert('Please fill all fields!');
    return;
  }

  setShowPopup(true);

  // Clear form
  setName('');
  setEmail('');
  setMessage('');

  setTimeout(() => {
    setShowPopup(false);
  }, 3000);
};
  


  return (
    <motion.div 
    initial={{opacity:0, y:50}}
    whileInView={{opacity:1,y:0}}
    transition={{duration:0.6, ease:'easeOut'}}
    viewport={{once:true}}
    id='contact'
    className='py-20 bg-dark-200'>

        <div className="conatiner mx-auto px-6">
            <h2 className='text-3xl font-bold text-center max-w-2xl mx-auto mb-16'>Get In <span className='text-purple'>Touch</span></h2>
            <p className='text-gray-400 text-center max-w-2xl mx-auto mb-16'>Have a project in mind or want to collaborate? Let's Talk!</p>

{/*contact form */}
            <div className='grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto'>
                <div>

                    <form onSubmit={handleSubmit} className='space-y-6'>
                        <div>
                            <label htmlFor="name" className='block text-gray-300 mb-2'>Your name</label>
                            <input   value={name}
  onChange={(e) => setName(e.target.value)} className='w-full bg-dark-300 border border-dark-400 rounded-lg px-4 py-3 outline-none' type="text" />
                        </div>

 <div>
                            <label htmlFor="name" className='block text-gray-300 mb-2'>Email Address</label>
                            <input value={email}
  onChange={(e) => setEmail(e.target.value)} className='w-full bg-dark-300 border border-dark-400 rounded-lg px-4 py-3 outline-none' type="text" />
                        </div>



 <div>
                            <label htmlFor="name" className='block text-gray-300 mb-2'>Your 
                                Message</label>

                            <textarea value={message} onChange={(e)=>setMessage(e.target.value)} className='w-full h-40  bg-dark-300 border border-dark-400 rounded-lg px-4 py-3 outline-none' type="text" />
                        </div>

                        <button   type='submit' className='w-full px-6 py-3 bg-purple rounded-lg font-medium hover:bg-purple-700 transition duration-300 cursor-pointer'>Send</button>


                    </form>

                </div>

  {/*contatct information */}
            <div className="sape-y-8">
                <div className="flex items-start">
                    <div className='text-purple text-2xl mr-4'>
                        <i class="fa-solid fa-location-crosshairs"></i>
                    </div>
                    <div>
                        <h3 className='text-lg font-semibold mb-2 '> Location</h3>
                        <p className='text-gray-400'>Noida</p>
                    </div>
                </div>


                                <div className="flex items-start">
                    <div className='text-purple text-2xl mr-4'>
<i class="fa-solid fa-envelope-open-text"></i>
                    </div>
                    <div>
                        <h3 className='text-lg font-semibold mb-2'>Email</h3>
                        <p className='text-gray-400'>thakuryashika862@gmail.com</p>
                    </div>
                </div>


                                <div className="flex items-start">
                    <div className='text-purple text-2xl mr-4'>
<i class="fa-solid fa-phone"></i>
                    </div>
                    <div>
                        <h3 className='text-lg font-semibold mb-2'>Phone</h3>
                        <p className='text-gray-400'>+91 6398381392</p>
                    </div>
                </div>

                <div className='pt-4'>
                    <h3 className='text-lg font-semibold mb-4'>Follow Me</h3>
                    <div className="flex space-x-4">

<a   href="https://github.com/thakuryashika862-rgb"
  target="_blank"
  rel="noopener noreferrer"
  className="hover:text-purple" className='hover:text-purple'> <i class="fa-brands fa-github"></i></a>
                       

<a  href="https://www.linkedin.com/in/yashi-thakur-07a419319?utm_source=share_via&utm_content=profile&utm_medium=member_android"
  target="_blank"
  rel="noopener noreferrer"
  className="hover:text-blue-500"
   className='hover:text-orange-400'> <i class="fa-brands fa-linkedin"></i>
</a>
                       

<a className='hover:text-blue'> <i class="fa-brands fa-twitter"></i></a>
                       

                   


                    </div>
                </div>
            </div>


            </div>

          
        </div>

      {showPopup && (
  <motion.div
    initial={{ opacity: 0, y: -50 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0 }}
    className="fixed top-5 right-5 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50"
  >
    ✅ Successfully Submitted!
  </motion.div>
)}
      
    </motion.div>

  )
}

export default Contact
