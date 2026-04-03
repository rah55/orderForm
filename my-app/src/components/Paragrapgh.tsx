
 type para ={
    p1:string,
    p2?:string,
    p3?:string,
    
 }

function Paragrapgh({p1,p2,p3}:para) {
  return (
    <div>
        <p className="text-xs">{p1}</p>
        <p  className="text-xs">{p2}</p>
        <p  className="text-xs">{p3}</p>
    </div>
  )
}

export default Paragrapgh