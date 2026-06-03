import jwt from 'jsonwebtoken'
import { env } from '../../config/env.service.js'


export const auth = async (req, res, next) => {
    let { authorization } = req.headers
    if (!authorization) {
        return res.status(401).json({ message: "Unauthorized" })
    }
    try {
        let decoded = jwt.verify(authorization, env.jwt_key)
        req.user = decoded
        next()
    } catch (err) {
        return res.status(401).json({ message: "Unauthorized" })
    }
}