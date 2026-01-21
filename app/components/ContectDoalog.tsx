"use client";

import { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
type propstypes={
  setactivesection:React.Dispatch<React.SetStateAction<string>>,
  activesection:string
}
export default function SlideUpDialog({setactivesection,activesection}:propstypes) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [savenav,setsavenav]=useState<string>()
  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // TODO: replace with real submit (API call / validation)
    console.log({ name, email, message });
    setOpen(false);
    // reset form
    setName("");
    setEmail("");
    setMessage("");
  }

  useEffect(()=>{
    if (open==true) {
      setsavenav(activesection)
      setactivesection("")
     
    }
    if (open==false) {
      if (savenav) {
      setactivesection(savenav!)
      
    }
    }
   
  },[open])
  return (
    <div className="flex justify-center items-center   px-4">
      <Dialog open={open} onOpenChange={setOpen} >
        <DialogTrigger asChild>
            <span className={`rounded-2xl cursor-pointer text-center  px-3   py-[3px] flex items-center gap-x-2  hover:text-[#e6e0ef] hover:scale-[1.05] ${open==true?"bg-[#6D28D9] hover:text-[#e6e0ef]":""}`}><MessageCircle className='size-[15px] md:block hidden text-[#6D28D9]'/><h4 className=''>Contect</h4></span>
        </DialogTrigger>

        <DialogContent className="p-0  border-none shadow-none max-w-md w-full ">
          <motion.div
            initial={{ y: 300, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 300, opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="bg-black rounded-t-2xl p-6 shadow-2xl w-full mx-auto"
          >
            {/* Accessible title required by DialogContent */}
            <DialogTitle className="text-xl font-semibold mb-4 text-white">Contact Us</DialogTitle>
           

            <form onSubmit={handleSubmit} className="space-y-4  ">

              <input
                type="text"
                placeholder="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full p-3 border rounded-xl text-white focus:outline-none focus:ring"
              />

              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full p-3 border text-white rounded-xl focus:outline-none focus:ring"
              />

              <textarea
                placeholder="Message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                className="w-full p-3 text-white border rounded-xl focus:outline-none focus:ring resize-none"
              />

              <div className="grid grid-cols-2 gap-3">
        <span className='rounded-2xl cursor-pointer  justify-center  relative px-3  py-[3px] flex items-center gap-x-2 bg-[#6D28D9] text-[#e6e0ef] font-semibold' onClick={() => setOpen(false)}><h4 className=''>Submit</h4></span>

                {/* <Button type="submit" className="w-full py-3 text-base rounded-xl">
                  Submit
                </Button> */}
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => setOpen(false)}
                  className="w-full py-3 text-base rounded-xl hover:bg-[#6D28D9] hover:text-white"
                >
                  Close
                </Button>
              </div>
            </form>
          </motion.div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
