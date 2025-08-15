import Conversation from '../Models/conversationModels.js';
import User from '../Models/userModels.js'

export const getUserBySearch=async(req,res)=>{
    try{
    const search=req.query.search || '';
    const currentUserID=req.user._conditions._id;
    const user=await User.find({
        $and:[
            {
             $or:[{username:{$regex:'.*'+search+'.*',$options:'i'}},
                {fullname:{$regex:'.*'+search+'.*',$options:'i'}}

             ]

              },{
                 _id:{$ne:currentUserID}
              }
                      ]
    }).select("-password").select("email")
    res.status(200).send(user)
    }
    catch{
        res.status(500).send({
            success:false,
            message:error
        })
        console.log(error)
    }
}


export const getCurrentChatters=async(req,res)=>{
    try{
           const currentUserID=req.user._id;
           const currentchatters=await Conversation.find({
            participants:currentUserID
           }).sort({updateAt:-1});
           if(!currentchatters || currentchatters.length===0) return res.status(200).send([]);
           const participantsIds=currentchatters.reduce((ids,Conversation)=>
        {
            const otherParticipants=Conversation.participants.filter (id=>id  !== currentUserID);
                 return[...ids,...otherParticipants]
        })
        const otherParticipantsIds=participantsIds.filter(id=>id.toString() !==currentUserID.toString());
        const user=await User.find({_id:{$in:otherParticipantsIds}}).select("-password").select("-email");
        const users=otherParticipantsIds.map(id=>user.find(user=>user._id.toString()===id.toString()));
        res.status(200).send(users)
    }
    catch(error){
        res.status(500).send({
            success:false,
            message:error
        })
        console.log(error)
    }
    
}