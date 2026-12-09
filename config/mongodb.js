import mongoose from 'mongoose'

let listenersAttached = false

const connectDB = async () => {
  // On n'attache les listeners qu'une seule fois
  if (!listenersAttached) {
    mongoose.connection.on('connected', () => console.log('Database connected'))
    mongoose.connection.on('disconnected', () => console.log('Database disconnected'))
    mongoose.connection.on('error', (err) => console.log('Database error:', err.message))
    listenersAttached = true
  }

  try {
    await mongoose.connect(`${process.env.MONGODB_URI}/prescripto`, {
      serverSelectionTimeoutMS: 10000, // échoue après 10 s si Atlas est injoignable
    })
  } catch (error) {
    console.error('Database connection failed:', error.message)
    process.exit(1)
  }
}

export default connectDB