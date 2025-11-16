import express from "express"

const app = express()
app.use(express.json())

let dataDummy = [
    { id: 1, nama: "adam" },
    { id: 2, nama: "apan" },
    { id: 3, nama: "arpiup" },
    { id: 4, nama: "DASUTIN" },
]

//MENGGUNAKAN METHOD GET
app.get("/users", function(req, res) {
    res.status(200).json({ msg: "suksesss", data: dataDummy })
})

//MENGGUNAKAN METHOD POST
app.post("/users", (req, res) => {
    const { nama } = req.body
    dataDummy.push({
        id: dataDummy.length + 1,
        nama: nama
    })

    res.status(201).json({
        msg: "user created",
        data: dataDummy.at(-1)
    })

})

//MENGGUNAKAN METODE PUT
app.put("/users/:id", (req, res) => {
    const { id } = req.params
    const { nama } = req.body

    if (id in dataDummy) {
        console.log("Id tersedia")
    } else {
        console.log("Id tidak tersedia")
    }

    let index = id - 1

    dataDummy[index] = {
        id: Number(id),
        nama: nama
    }

    res.status(200).json({ msg: `id : ${id} updated` })

})

//MENGGUNAKAN METODE DELETE
app.delete("/users/:id", (req, res) => {
    const { id } = req.params
    let index = id - 1
    dataDummy.splice(index, 1)

    res.status(200).json({ msg: `data sudah dihapus` })
})


app.listen(5500, () => console.log("Server running on http://localhost:5500"))