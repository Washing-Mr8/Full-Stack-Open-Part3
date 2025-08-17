const mongoose = require('mongoose')

mongoose.set('strictQuery', false)


const url = process.env.MONGODB_URI


console.log('connecting to', url)

mongoose.connect(url)

  .then(result => {
    console.log('connected to MongoDB')
  })
  .catch(error => {
    console.log('error connecting to MongoDB:', error.message)
  })

const numberRegEx = /^\d{2,3}-\d{6,}$/

const numberValidator = (number) => {
  return numberRegEx.test(number)
}

const personSchema = new mongoose.Schema({
  name: {
    type: String,
    minLength: [3,'The name has to be at least 3 characters, "{VALUE}" is not valid'],
    required: true
  },
  number: {
    type: String,
    validate : {
      validator : numberValidator,
      message: props => `"${props.value}" is not a valid phone number (try xx-xxxxxx)`
    }
  }
})

personSchema.set('toJSON', {
  transform: (document, returnedObject) => {
    returnedObject.id = returnedObject._id.toString()
    delete returnedObject._id
    delete returnedObject.__v
  }
})


module.exports = mongoose.model('Person', personSchema)