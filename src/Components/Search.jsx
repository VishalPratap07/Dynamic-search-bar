import React, { useState, useEffect } from "react";

const styles = {
    Container: {
        minHeight: "100vh",
        background: "linear-gradient(135deg, #e0e7ff, #f8fafc)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        paddingTop: "120px",
        boxSizing: "border-box",
        fontFamily: "Arial, sans-serif",
    },

    searchBarContainer: {
        height: "70px",
        width: "550px",
        backgroundColor: "#ffffff",
        padding: "8px 10px",
        borderRadius: "18px",
        display: "flex",
        alignItems: "center",
        boxShadow: "0 10px 30px rgba(37, 99, 235, 0.12)",
        border: "1px solid #e2e8f0",
        boxSizing: "border-box",
    },

    suggestionContainer: {
        width: "550px",
        backgroundColor: "white",
        marginTop: "18px",
        borderRadius: "16px",
        overflow: "hidden",
        boxShadow: "0 10px 25px rgba(15, 23, 42, 0.08)",
        border: "1px solid #e2e8f0",
    },

    input: {
        width: "80%",
        height: "100%",
        border: "none",
        outline: "none",
        backgroundColor: "transparent",
        fontSize: "17px",
        padding: "0 20px",
        color: "#1e293b",
        boxSizing: "border-box",
    },

    button: {
        width: "20%",
        height: "85%",
        borderRadius: "12px",
        border: "none",
        background: "linear-gradient(135deg, #2563eb, #4f46e5)",
        color: "white",
        fontSize: "16px",
        fontWeight: "600",
        cursor: "pointer",
        boxShadow: "0 4px 10px rgba(37, 99, 235, 0.25)",
    },

    suggestion: {
        width: "100%",
        minHeight: "60px",
        backgroundColor: "white",
        display: "flex",
        justifyContent: "flex-start",
        alignItems: "center",
        padding: "0 25px",
        boxSizing: "border-box",
        borderBottom: "1px solid #f1f5f9",
        cursor: "pointer",
        transition: "background-color 0.2s ease",
    },

    suggestionText: {
        fontSize: "16px",
        color: "#334155",
        fontWeight: "500",
        margin: 0,
    },
};

const Search = () => {
    const [query, SetQuery] = useState("");

    const handleChange = (e) => {
        SetQuery(e.target.value);
    };

    async function fetchData() {
        const apiData = await fetch(`https://dummyjson.com/products/search?q=${query}`);
        const data = await apiData.json();
        console.log(data);
    }

    useEffect(() => {
        fetchData();
    }, [query]);

    return (
        <div style={styles.Container}>

            <div style={styles.searchBarContainer}>
                <input
                    value={query}
                    onChange={handleChange}
                    style={styles.input}
                    placeholder="Search products"
                />

                <button style={styles.button}>Search</button>
            </div>

            <div style={styles.suggestionContainer}>
                <div style={styles.suggestion}>
                    <p style={styles.suggestionText}>
                        hey i am a suggestion
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Search;
