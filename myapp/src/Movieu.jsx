import { useState } from "react";

function Movieu(props)
{
    const [search,setSearch]=useState("");

    const filteredMovies = props.m.filter((movie)=>
        movie.mname.toLowerCase().includes(search.toLowerCase())
    );

    return(
        <>
            <div style={{padding:"10px",fontFamily:"Arial"}}>

                <h2 style={{textAlign:"center"}}>
                    🎬 Movies
                </h2>

                <center>
                    <input
                        type="text"
                        placeholder="Search Movie"
                        value={search}
                        onChange={(e)=>setSearch(e.target.value)}

                        style={{
                            padding:"6px",
                            width:"220px",
                            marginBottom:"15px"
                        }}
                    />
                </center>

                <div style={{
                    display:"flex",
                    flexWrap:"wrap",
                    gap:"10px",
                    justifyContent:"center"
                }}>
                    {
                        filteredMovies.map((movie)=>

                            <div
                                

                                style={{
                                    border:"1px solid gray",
                                    padding:"8px",
                                    width:"160px",
                                    textAlign:"center",
                                    borderRadius:"8px"
                                }}
                            >

                                <img
                                    src={movie.img}
                                    alt={movie.mname}

                                    style={{
                                        width:"100%",
                                        height:"180px",
                                        objectFit:"cover",
                                        borderRadius:"5px"
                                    }}
                                />

                                <h4>{movie.mname}</h4>

                            </div>
                        )
                    }
                </div>

            </div>
        </>
    )
}

export default Movieu;