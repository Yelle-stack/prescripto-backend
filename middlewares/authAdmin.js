import jwt from 'jsonwebtoken'

// admin authentication middleware
const authAdmin = async (req, res, next) => {
  try {
    // le token est envoyé par le frontend dans le header "atoken"
    const { atoken } = req.headers

    if (!atoken) {
      return res.json({ success: false, message: 'Not Authorized, Login Again' })
    }

    // décode le token avec la clé secrète (lève une erreur s'il est invalide)
    const token_decode = jwt.verify(atoken, process.env.JWT_SECRET)

    // au login on a signé email + password : on compare avec le .env
    if (token_decode !== process.env.ADMIN_EMAIL + process.env.ADMIN_PASSWORD) {
      return res.json({ success: false, message: 'Not Authorized, Login Again' })
    }

    next()
  } catch (error) {
    // token falsifié, mal formé ou signé avec un autre JWT_SECRET
    if (error.name === 'JsonWebTokenError' || error.name === 'TokenExpiredError') {
      return res.json({ success: false, message: 'Not Authorized, Login Again' })
    }
    console.log(error.message)
    res.json({ success: false, message: error.message })
  }
}

export default authAdmin