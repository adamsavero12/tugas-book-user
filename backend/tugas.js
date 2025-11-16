import express from "express"

const app = express()
app.use(express.json())

let dataBuku = [
    { id: 1, buku: "Sangkuriang" },
    { id: 2, buku: "Danau Toba" },
    { id: 3, buku: "Naruto" },
    { id: 4, buku: "One Piece" },
    { id: 5, buku: "Pahlawan Negara" }
]

//GET
app.get("/users", function(req, res) {
    res.status(200).json({ msg: "list buku", data: dataBuku })
})

//listen
app.listen(5000, () => console.log("server running on http://localhost:5000"))