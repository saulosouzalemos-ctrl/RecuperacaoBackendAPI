import express from 'express'
import calculadora from "../repository/calculadora.js"

const router = express.Router()


router.get("/somar", (req, res) => {
    const { num1, num2 } = req.query 
    const resultado = Number(num1) + Number(num2)

    res.status(200).send({
        message: "resultado"
    })
})
router.get("/subtrair", (req, res) => {
    const [num1, num2 ] = req.query
    const resultado = Number(num1) - Number(num2)

    res.status(200).send({
        message: "resultado"
    })
})
router.get("/multiplicar", (req, res) => {
    const [num1, num2 ] = req.query
    const resultado = Number(num1) * Number(num2) 

    res.status(200).send({
        message: "resultado"
    })
})
router.get("/dividir", (req, res) => {
    const [num1, num2 ] = req.query 
    const resultado = Number(num1) / Number(num2)

    res.status(200).send({
        message: "resultado"
    })
})

export default router