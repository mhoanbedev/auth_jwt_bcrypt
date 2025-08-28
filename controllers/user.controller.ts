import { RequestHandler } from "express";




// [GET] /user/profile
export const profile: RequestHandler =  async (req, res) => {
    try {
        res.status(200).json({
            message : "Thông tin cá nhân",
            infoUser : req.user
        })
    } catch (error) {
        res.status(400).json({
            message : "Chưa đăng nhập!"
        })
    }
}