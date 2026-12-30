import Button from "./Button"

function Navbar() {
  return (
  <nav className="content-shell justify-between py-4 sm:py-6 flex items-center border-b-[2px] border-b-zinc-700">
      <div className="nleft flex items-center">
        <img src="https://assets-global.website-files.com/6334198f239547d0f9cd84b3/63349803431f1562dccf1802_refokus%20logo.svg"
         alt=""
         className="w-[88px] shrink-0 sm:w-[100px]"/>
      <div className="links ml-6 hidden text-white items-center gap-5 lg:ml-20 lg:flex lg:gap-10">
       {["Home", "Work", "Culture", "", "News"].map((elem,index)=>
         ( <a 
         className="text-sm flex items-center gap-1" 
         href="#" 
         key={index}>
          {elem.length === 0 ? (<span className="w-0.5 h-5 bg-zinc-700"></span>) : index === 1 && (<span style={{backgroundColor: "yellow"}} className="incline-block w-2 h-2 rounded-full "></span>)}
        {elem}
       </a>
      ))}
      </div>
    </div>
       <Button/>
 </nav>
    
  )
}

export default Navbar
