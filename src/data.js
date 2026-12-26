import sms from './sms.svg';import smpp from './smpp.svg';import whatsapp from './whatsapp.svg';import ivr from './ivr.svg';import rcs from './rcs.svg';import saas from './saas.svg'
const s=(id,name,icon,text,points)=>({id,name,icon,text,points})
export const services=[
s('bulk-sms','Bulk SMS',sms,'Reach your customers quickly and reliably.',['Offers and alerts','OTP and transaction messages','Delivery reports']),
s('smpp','SMPP Solutions',smpp,'High-volume messaging with speed and reliability.',['Direct SMPP connectivity','Built for large volumes','Suited to resellers and enterprises']),
s('whatsapp','WhatsApp API',whatsapp,'Real-time, two-way conversations with customers.',['Automated replies','Order and booking updates','Rich media messages']),
s('ivr','IVR Solutions',ivr,'Route calls and collect information automatically.',['Press-key menus','Call routing','Surveys and feedback']),
s('rcs','RCS Messaging',rcs,'Richer messages than plain SMS and MMS.',['Images and carousels','Tappable reply buttons','Branded sender']),
s('saas','SaaS',saas,'Software that upgrades your business processes.',['Cloud based','Customer engagement tools','Scales with your team'])]
