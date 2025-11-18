import express from "express"
const app = express()
app.use(express.json())

let users = [
    { id: 1, name: "Adam", role: "admin" },
    { id: 2, name: "Savero", role: "student" }
]

let books = [
    { book_id: 1, book_name: "Sangkuriang", ISBN: "1111", borrowed: false },
    { book_id: 2, book_name: "Danau Toba", ISBN: "2222", borrowed: false },
]

//ROLE 
function authorize(roles) {
    return (req, res, next) => {
        const role = req.headers["role"]
        if (!roles.includes(role)) {
            return res.status(403).json({ message: "forbidden" })
        }
        next()
    }
}

//USER 
app.get("/users", function(req, res) {
    res.status(200).json({ msg: "List Users", data: users })
})

//GET ALL BOOKS
app.get("/book", authorize(["admin", "student"]), (req, res) => {
    res.status(200).json({ msg: "All Book", data: books })
})

//GET BOOKS BY ID
app.get("/book/:id", authorize(["admin", "student"]), (req, res) => {
    const book = books.find(b => b.book_id == req.params.id)
    if (!book) return res.status(404).json({ msg: "Book not found" })
    res.status(200).json({ msg: "Book By ID", data: book })
        // res.status(200).json({ msg: "All Book By ID", data: books })
})

//CREATE BOOK (post)
app.post("/book", authorize(["admin"]), (req, res) => {
    const { book_name, ISBN } = req.body

    books.push({
        book_id: books.length + 1,
        book_name: book_name,
        ISBN: ISBN,
    })

    res.status(201).json({
        msg: "book created",
        data: books.at(-1)
    })

})

//UPDATE BOOK 
app.put("/book/:id", authorize(["admin"]), (req, res) => {
    const { id } = req.params
    const { book_name } = req.body
    const { ISBN } = req.body

    const index = books.findIndex(b => b.book_id == id)
    if (index === -1) return res.status(404).json({ msg: "Book not found" })

    books[index] = {
        id: Number(id),
        book_name,
        ISBN: ISBN,
    }
    res.status(200).json({ msg: `book updated`, data: books[index] })

})

//DELETE BOOK

app.delete("/book/:id", authorize(["admin"]), (req, res) => {
    const { id } = req.params
    let index = id - 1;
    books.splice(index, 1);


    res.status(200).json({ msg: `data sudah dihapus` })
})

//BORROW BOOK

//listen
app.listen(2500, () => console.log(`server running on http://localhost:2500`))



// //MENGGUNAKAN METHOD GET
// app.get("/buku", function(req, res) {
//     res.status(200).json({ msg: "list buku", data: dataBuku })
// })

// //MENGGUNAKAN METHOD POST
// // app.post("/buku", (req, res) => {
// //     const { buku, user } = req.body

// //     if (!buku) return res.status(400).json({ msg: "field 'buku' wajib" })

// //     const newBuku = {
// //         id: dataBuku.length + 1,
// //         buku: buku,
// //         user: user
// //     }
// //     dataBuku.push(newBuku)

// //     res.status(201).json({
// //         msg: "buku dibuat",
// //         data: dataBuku.at(-1)
// //     })

// // })

// //PUT

// app.put("/buku/:id", (req, res) => {
//     const { id } = req.params
//     const { buku } = req.body
//     const { user } = req.body

//     if (id in dataBuku) {
//         console.log("Id tersedia")
//     } else {
//         console.log("Id tidak tersedia")
//     }

//     let index = id - 1

//     dataBuku[index] = {
//         id: Number(id),
//         buku: buku,
//         user: user
//     }

//     res.status(200).json({ msg: `buku ${buku} telah dipinjam oleh ${user}` })

// })

//MENGGUNAKAN METODE DELETE
// app.delete("/buku/:id", (req, res) => {
//     const { id } = req.params
//     let index = id - 1
//     dataBuku.splice(index, 1)

//     res.status(200).json({ msg: `data sudah dihapus` })
// })