import { useState } from "react";
export default function Generalinfo(){
  const[info,setinfo]=useState({
    name:"",
    email:"",
    phone:"",
  })
  const[isediting,setisediting]=useState(true)
  function handlechange(event){
    const{ name, value }=event.target;
    setinfo({
      ...info,
      [name]:value
    });

}
  function handleSubmit(e) {
    e.preventDefault();
    setisediting(false);
  }
return(
  <>
<section>
  <h2>GeneralInformation</h2>
  {isediting?(
    <form onSubmit={handleSubmit}>
      <input type="text" name="name" placeholder="Name" value={info.name} onChange={handlechange}/>
      <input type="email" name="email" placeholder="Email" value={info.email} onChange={handlechange}/>
      <input type="tel" name="phone" placeholder="Phone Number" value={info.phone} onChange={handlechange}/>
      
      <button type="submit">Submit</button>
    </form>
  ):<div><p>Name: {info.name}</p><p>Email: {info.email}</p><p>Phone: {info.phone}</p><button onClick={() => setisediting(true)}>Edit</button></div>}
</section>
  </>
)
}
export function Education(){
  const[edu,setedu]=useState({
    school:"",
    degree:"",
    graduationyear:"",
  })
  const[isediting,setisediting]=useState(true);
  function HandleChange(event){
    const{name,value}=event.target;
    setedu({
      ...edu,
      [name]:value
    })
  }
  function Handlesubmit(e){
    e.preventDefault();
    setisediting(false);
  }
  return(
    <>
    <section>
      <h2>Education</h2>
      {isediting?(
        <form onSubmit={Handlesubmit}>
          <input type="text" name="school" placeholder="School" value={edu.school} onChange={HandleChange}/>
          <input type="text" name="degree" placeholder="Degree" value={edu.degree} onChange={HandleChange}/>
          <input type="number" name="graduationyear" placeholder="Graduation Year" value={edu.graduationyear} onChange={HandleChange}/>
          
          <button type="submit">Submit</button>
        </form>
      ):<div><p>School: {edu.school}</p><p>Degree: {edu.degree}</p><p>Graduation Year: {edu.graduationyear}</p><button onClick={() => setisediting(true)}>Edit</button></div>}
    </section>
    </>
  )
}
export function Experience(){
  const[exp,setexp]=useState({
      company: '',
    position: '',
    duration: ''
  })
  const[isediting,setisediting]=useState(true);
function HandleChange(event){
  const{name,value}=event.target;
  setexp({
    ...exp,
    [name]:value
  })
}
function Handlesubmit(e){
  e.preventDefault();
  setisediting(false);
}
return(
  <>
  <section>
    <h2>Exprience</h2>
    {isediting?(<form onSubmit={Handlesubmit}>
      <input type="text" name="company" placeholder="Company" value={exp.company} onChange={HandleChange}/>
      <input type="text" name="position" placeholder="Position" value={exp.position} onChange={HandleChange}/>
      <input type="text" name="duration" placeholder="Duration" value={exp.duration} onChange={HandleChange}/>
     
      <button type="submit">Submit</button>

    </form>):<div><p>Company: {exp.company}</p><p>Position: {exp.position}</p><p>Duration: {exp.duration}</p> <button onClick={() => setisediting(true)}>Edit</button></div>}

  </section>
  </>
)
}