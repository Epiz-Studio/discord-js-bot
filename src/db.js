const mongoose=require('mongoose');const env=require('./env');
let connected=false;
async function connectDb(){if(!env.mongo){console.log('MongoDB not set, in-memory mode');return null}try{await mongoose.connect(env.mongo,{dbName:env.mongoDb});connected=true;console.log('MongoDB Atlas connected');return mongoose.connection}catch(err){console.error('MongoDB error',err.message);return null}}
const schema=(o)=>new mongoose.Schema(o,{timestamps:true});
const GuildSettings=mongoose.models.GuildSettings||mongoose.model('GuildSettings',schema({guildId:{type:String,unique:true},prefix:String,welcomeChannel:String,welcomeMessage:String,farewellChannel:String,farewellMessage:String,autorole:String,automod:{type:Object,default:{}},logChannel:String,ticketCategory:String,suggestionChannel:String,counterChannel:String,modLogChannel:String}));
const Profile=mongoose.models.Profile||mongoose.model('Profile',schema({guildId:String,userId:String,coins:{type:Number,default:0},bank:{type:Number,default:0},xp:{type:Number,default:0},level:{type:Number,default:0},inventory:{type:Array,default:[]},lastDaily:Number,lastWork:Number,rep:{type:Number,default:0},bio:String}));
const Warning=mongoose.models.Warning||mongoose.model('Warning',schema({guildId:String,userId:String,modId:String,reason:String}));
const Ticket=mongoose.models.Ticket||mongoose.model('Ticket',schema({guildId:String,channelId:String,userId:String,topic:String,status:{type:String,default:'open'}}));
const Giveaway=mongoose.models.Giveaway||mongoose.model('Giveaway',schema({guildId:String,channelId:String,messageId:String,prize:String,endsAt:Number,winners:{type:Number,default:1},hostId:String,ended:Boolean}));
const Suggestion=mongoose.models.Suggestion||mongoose.model('Suggestion',schema({guildId:String,userId:String,text:String,status:{type:String,default:'pending'},messageId:String}));
const Reminder=mongoose.models.Reminder||mongoose.model('Reminder',schema({userId:String,channelId:String,text:String,at:Number,done:Boolean}));
const mem={settings:new Map(),profiles:new Map()};
async function getSettings(gid){if(connected){let s=await GuildSettings.findOne({guildId:gid});if(!s)s=await GuildSettings.create({guildId:gid});return s}if(!mem.settings.has(gid))mem.settings.set(gid,{guildId:gid,automod:{},save:async()=>{}});return mem.settings.get(gid)}
async function getProfile(gid,uid){const k=gid+':'+uid;if(connected){let p=await Profile.findOne({guildId:gid,userId:uid});if(!p)p=await Profile.create({guildId:gid,userId:uid});return p}if(!mem.profiles.has(k))mem.profiles.set(k,{guildId:gid,userId:uid,coins:0,bank:0,xp:0,level:0,inventory:[],rep:0,save:async()=>{}});return mem.profiles.get(k)}
module.exports={connectDb,mongoose,isConnected:()=>connected,GuildSettings,Profile,Warning,Ticket,Giveaway,Suggestion,Reminder,getSettings,getProfile};
