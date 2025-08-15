
import User from "../Models/userModels.js";
import bcryptjs from 'bcryptjs'
import jwtToken from "../utils/jwtwebToken.js";
// export const userRegister=async(req,res)=>{
//     try{
//           const{  fullname,username, email, gender,password, profilepic}=req.body;
//           const user=await User.findOne({username,email});
//           if(user) return res.status(500).send({success:false,message:"UserName or Email Already Exist"});
//           const hashPassword =bcryptjs.hashSync(password,10);
//           const profileBoy=profilepic || `https://avatar.iran.liara.run/public/boy?username=${username}`;
//           const profileGirl=profilepic || `https://avatar.iran.liara.run/public/girl?username=${username}`;


//           const newUser=new User({
//             fullname,
//             username,
//             email,
//             password:hashPassword,
//             gender,
//             profilepic:gender==="male"?profileBoy :profileGirl
//           })
//           if(newUser){
//             await newUser.save();
//             jwtToken(newUser._id,res)

//           }
//           else{
//             res.status(500).send({success:false,message:"Invalid User Data"})
//           }
//           res.status(201).send({
//             _id:newUser._id,
//             fullname:newUser.fullname,
//             username:newUser.username,
//             profilepic:newUser.profilepic,
//             email:newUser.email,
//           })
//     }
//     catch(error){
//         res.status(500).send({
//             success:false,
//             message:error
//         })
//         console.log(error);
//     }
// }
export const userRegister = async (req, res) => {
  try {
    const { fullname, username, email, gender, password, profilepic } = req.body;

    if (!fullname || !username || !email || !password || !gender) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    // Check if username or email already exists
    const existingUsername = await User.findOne({ username });
    const existingEmail = await User.findOne({ email });

    if (existingUsername || existingEmail) {
      return res.status(400).json({
        success: false,
        message: "Username or Email already exists",
      });
    }

    const hashPassword = bcryptjs.hashSync(password, 10);
    const profileBoy = profilepic || `https://avatar.iran.liara.run/public/boy?username=${username}`;
    const profileGirl = profilepic || `https://avatar.iran.liara.run/public/girl?username=${username}`;

    const newUser = new User({
      fullname,
      username,
      email,
      password: hashPassword,
      gender,
      profilepic: gender === "male" ? profileBoy : profileGirl,
    });

    await newUser.save();

    jwtToken(newUser._id, res);

    return res.status(201).json({
      success: true,
      _id: newUser._id,
      fullname: newUser.fullname,
      username: newUser.username,
      profilepic: newUser.profilepic,
      email: newUser.email,
    });

  } catch (error) {
    console.error("Registration error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error during registration",
    });
  }
};


export const userLogin=async(req,res)=>{
    try{
     const {email,password}=req.body;
      const user=await User.findOne({email})
      if(!user) return res.status(500).send({success:false,message:"email Doesn't Exist"})
        const comparePass=bcryptjs.compareSync(password,user.password || "");
    if(!comparePass)return res.status(500).send({success:false,message:"email or password doesnot matching"})
        jwtToken(user._id,res)
        res.status(200).send({
          _id:user._id,
            fullname:user.fullname,
            username:user.username,
            profilepic:user.profilepic,
            email:user.email,
            message:"successfully login"
        })
    }
    catch (error){
        res.status(500).send({
            success:false,
            message:error
        })
        console.log(error);

    }
}

export const userLogOut=async(req,res)=>{
    try{
        res.cookie("jwt",'',{
  maxAge:0
        })
        res.status(200).send({message:"User logout"})
      
    }
    catch{
        res.status(500).send({
            success:false,
            message:error
        })
        console.log(error)
    }
}