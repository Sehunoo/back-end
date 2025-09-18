const express = require('express');
const mongoose = require('mongoose');
const app = express();
app.use(express.json());
mongoose.connect('mongodb+srv://obirayjaklin_db_user:6wl64WimVmtkD0TT@cluster0.i4lgi1g.mongodb.net/', { useNewUrlParser: true, useUnifiedTopology: true })
.then(() => {console.log('MongoDB connected')})
.catch(err => {console.log(err)}
);
const userSchema = new mongoose.Schema({
  name: String,
  age: Number,

  email: String
});
const User = mongoose.model('User', userSchema);








app.listen(3000, () => {

  console.log('Server is running on port 3000');
});
app.get('/', async (req, res) => {
   
    const users = await User.find();
    res.send(users);
  } );
app.post('/users/new', async (req, res) => {
    const newUser = await newUser.create(req.body);
    res.send(newUser);
  } );
app.put('/users/update/:id', async (req, res) => {
    const { id } = req.params;
    const updatedUser = await User.findByIdAndUpdate(id, req.body, { new: true });
    res.send(updatedUser);
  } );
app.delete('/users/delete/:id', async (req, res) => {
    const { id } = req.params;
    await User.findByIdAndDelete(id);
    res.send(deleteUser );
  } );