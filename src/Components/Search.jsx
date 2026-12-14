import React, { useState } from "react";

const styles = {
    Container:{},
    searchBarContainer:{
        height:"8vh",
        widht:"40vw",
        backgroundColor:"white",
        padding:"10px",
        borderRadius:"25px",
        padding:"12px",
    },
    suggestionContainer:{
        width:"40vw",
        backgroundColor:"white",
        paddingTop:"25",
    },
    input:{
       width:"80%",
       height:"100%",
       border:"none",
       outline:"none",
       backgroundColor:"white",
       fontSize:"20",
       
       
    },
    button:{
        width:"20%",
        height:"100%",
        borderRadius:"25",
        border:"white",
        backgroundColor:"grey",


    },
    suggestion:{
        width:"100%",
        height:"5vh",
        backgroundColor:"white",
        display:"flex",
        justifyContent:"center",
        alignItems:"center",
        borderRadius:"15",
        borderTop:"1px solid grey",


    },
    suggestionText:{},
};


const Search = () =>{
const [query,SetQuery] = useState("");

const handleChange = (e)=>{
    SetQuery(e.target.value);
}



    return (
        <div>
            <div style = {styles.Container}></div>
            {/* {console.log(query)} */}
           <div style = {styles?.searchBarContainer}>
           <input value={query} onChange ={handleChange} style = {styles?.input}/>
           <button style = {styles?.button}>Search</button>
           </div>
           <div style = {styles?.suggestionContainer}>
            <div style = {styles?.suggestion}>
                <p style={styles?.suggestionText}>hey i am a suggestion</p>
            </div>
           </div>
        </div>
    )
}
export default Search