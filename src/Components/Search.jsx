import React from "react";

const styles = {
    Container:{},
    searchBarContainer:{},
    suggestionContainer:{},
    input:{},

}

const Search = () =>{
    return (
        <div>
            <div style = {styles.Container}></div>
           <div style = {styles?.searchBarContainer}></div>
           <div style ={styles?.suggestionContainer}></div>
           <div style = {styles?.input}></div>
           
        </div>
    )
}
export default Search