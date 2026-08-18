import express from 'express'
import calculadora from './router/calculadora.js'

const app = express()
app.use(express.json())

app.use("api/v1/calculadora", calculadora)


app.listen(3000, () => {
    console.log("servidor rodando na porta 3000")
})