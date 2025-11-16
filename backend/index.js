import express from "express"

const app = express()
app.use(express.json())

// let dataBuku = [
//     { id: 1, buku: "Sangkuriang" },
//     { id: 2, buku: "Danau Toba" },
//     { id: 3, buku: "Naruto" },
//     { id: 4, buku: "One Piece" },
//     { id: 5, buku: "Pahlawan Negara" }
// ]

let dataBuku = [
    { id: 1, buku: "", user: "" },
    { id: 2, buku: "", user: "" },
    { id: 3, buku: "", user: "" },
]

//GET
app.get("/buku", function(req, res) {
    res.status(200).json({ msg: "list buku", data: dataBuku })
})

//MENGGUNAKAN METHOD POST
app.post("/buku", (req, res) => {
    const { buku, user } = req.body

    if (!buku) return res.status(400).json({ msg: "field 'buku' wajib" })

    const newBuku = {
        id: dataBuku.length + 1,
        buku: buku,
        user: user
    }
    dataBuku.push(newBuku)

    res.status(201).json({
        msg: "buku dibuat",
        data: dataBuku.at(-1)
    })

})

//PUT

app.put("/buku/:id", (req, res) => {
    const { id } = req.params
    const { buku } = req.body
    const { user } = req.body

    if (id in dataBuku) {
        console.log("Id tersedia")
    } else {
        console.log("Id tidak tersedia")
    }

    let index = id - 1

    dataBuku[index] = {
        id: Number(id),
        buku: buku,
        user: user
    }

    res.status(200).json({ msg: `buku ${buku} telah dipinjam oleh ${user}` })

})

//MENGGUNAKAN METODE DELETE
app.delete("/buku/:id", (req, res) => {
    const { id } = req.params
    let index = id - 1
    dataBuku.splice(index, 1)

    res.status(200).json({ msg: `data sudah dihapus` })
})

//listen
app.listen(3000, () => console.log("server running on http://localhost:3000"))