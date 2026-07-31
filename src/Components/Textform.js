import React ,{useState}from 'react'

export default function Textform(props) {
    const handelUpClick=()=>{
        // console.log("UpperCase was clicked"+text)
        let newText=text.toUpperCase();
        setText(newText)  
    }
    const handelOnChange=(event)=>{
        // console.log("On Changed")
        setText(event.target.value)
    }
    const handelLoClick=()=>{
        let newText=text.toLowerCase();
        setText(newText)
    }
    const handelClear=()=>{
        let newtext=""
        setText(newtext)

    }
    const [text,setText]=useState("")
    return (
        <>
        
        <div className='container'>
            <h1>{props.heading}</h1>
            <div className="mb-3">

                <textarea className="form-control" value={text} onChange={handelOnChange} id="myBox" rows="8"></textarea>
                
            </div>
            <button className="btn btn-primary mx-1" onClick={handelUpClick}>Convert to Uppercase</button>
            <button className='btn btn-primary mx-1' onClick={handelLoClick}>Convert to Lowercase</button>
            <button className='btn btn-primary mx-1' onClick={handelClear}>Clear Text</button>

        </div>
        <div className="container my-5">
            <h2>Your Text Summary</h2>
            <p>{text.split(" ").length} Words and {text.length} Characters</p>
            <p>{0.008*text.split(" ").length} Minutes to Read</p>
            <h2>Preview</h2>
            <p>{text}</p>


        </div>
        </>
    )
}
