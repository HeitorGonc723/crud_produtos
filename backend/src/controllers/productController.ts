import { Request, Response } from 'express'
import { db } from '../database/connection'

type ProductBody = {
    nome?: string
    descricao?: string
    preco?: number
    quantidade?: number
}

const parseId = (value: string | string[] | undefined) => {
    if (!value) return null

    const valor = Array.isArray(value) ? value[0] : value
    const id = Number(valor)
    return Number.isNaN(id) ? null : id
}

// GET /produtos (aceitar ?q= para busca por nome)
export const getProducts = async (req: Request, res: Response) => {
    const { q } = req.query
    const termo = typeof q === 'string' ? q : ''

    const produtos = termo
        ? await db('produtos').whereILike('nome', `%${termo}%`).orderBy('id')
        : await db('produtos').orderBy('id')

    return res.status(200).json({ message: 'Dados consultados com sucesso', data: produtos })
}

// GET /produtos/:id
export const getProductById = async (req: Request, res: Response) => {
    const id = parseId(req.params.id)

    if (id === null) {
        return res.status(404).json({ message: 'Produto não encontrado !' })
    }

    const produto = await db('produtos').where({ id }).first()

    if (!produto) {
        return res.status(404).json({ message: 'Produto não encontrado !' })
    }

    return res.status(200).json({ message: 'Consulta realizada com sucesso !', data: produto })
}

// POST /produtos
export const createProduct = async (req: Request, res: Response) => {
    const { nome, descricao, preco, quantidade } = req.body as ProductBody

    const [id] = await db('produtos').insert({
        nome,
        descricao,
        preco,
        quantidade: quantidade ?? 0
    })

    const produtoCriado = await db('produtos').where({ id }).first()

    return res.status(201).json({
        message: 'Produto cadastrado com sucesso !',
        data: produtoCriado
    })
}

// PUT /produtos/:id
export const updateProduct = async (req: Request, res: Response) => {
    const id = parseId(req.params.id)

    if (id === null) {
        return res.status(404).json({ message: 'Produto não encontrado !' })
    }

    const produtoExiste = await db('produtos').where({ id }).first()

    if (!produtoExiste) {
        return res.status(404).json({ message: 'Produto não encontrado !' })
    }

    const dadosAtualizados: ProductBody = {}

    if (req.body.nome !== undefined) dadosAtualizados.nome = req.body.nome
    if (req.body.descricao !== undefined) dadosAtualizados.descricao = req.body.descricao
    if (req.body.preco !== undefined) dadosAtualizados.preco = req.body.preco
    if (req.body.quantidade !== undefined) dadosAtualizados.quantidade = req.body.quantidade

    await db('produtos').where({ id }).update(dadosAtualizados)
    const produtoAtualizado = await db('produtos').where({ id }).first()

    return res.status(200).json({ message: 'Dados atualizados com sucesso !', data: produtoAtualizado })
}

// DELETE /produtos/:id
export const deleteProduct = async (req: Request, res: Response) => {
    const id = parseId(req.params.id)

    if (id === null) {
        return res.status(404).json({ message: 'Produto não encontrado !' })
    }

    const produtoExiste = await db('produtos').where({ id }).first()

    if (!produtoExiste) {
        return res.status(404).json({ message: 'Produto não encontrado !' })
    }

    await db('produtos').where({ id }).del()

    return res.status(200).json({ message: 'Dados excluídos com sucesso !' })
}
