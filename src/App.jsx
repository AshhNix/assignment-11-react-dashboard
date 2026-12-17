import { useMemo, useState } from 'react'
import { AppBar, Avatar, Box, Card, CardContent, CssBaseline, Drawer, Grid, IconButton, InputAdornment, MenuItem, Select, Table, TableBody, TableCell, TableHead, TableRow, TextField, Toolbar, Typography } from '@mui/material'
import { Dashboard, Menu, Notifications, Search, TrendingUp, People, ShoppingBag, AttachMoney } from '@mui/icons-material'
import { BarChart, Bar, CartesianGrid, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import './App.css'

const rows=[
 {id:'INV-1042',customer:'Nora Lee',region:'North',status:'Paid',amount:8200,date:'Dec 14'},
 {id:'INV-1041',customer:'Theo Martin',region:'West',status:'Pending',amount:4970,date:'Dec 13'},
 {id:'INV-1040',customer:'Mina Shah',region:'South',status:'Paid',amount:6340,date:'Dec 12'},
 {id:'INV-1039',customer:'Amelia Jones',region:'East',status:'Refunded',amount:2180,date:'Dec 11'},
 {id:'INV-1038',customer:'Sam Wilson',region:'North',status:'Paid',amount:9180,date:'Dec 10'},
]
const trend=[{m:'Jul',v:38},{m:'Aug',v:52},{m:'Sep',v:47},{m:'Oct',v:66},{m:'Nov',v:72},{m:'Dec',v:89}]
const channels=[{name:'Direct',value:44},{name:'Social',value:28},{name:'Search',value:18},{name:'Referral',value:10}]
const kpis=[{label:'Revenue',value:'$128.4K',icon:<AttachMoney/>},{label:'Orders',value:'2,840',icon:<ShoppingBag/>},{label:'Customers',value:'12,430',icon:<People/>},{label:'Conversion',value:'4.82%',icon:<TrendingUp/>}]
function App(){
 const [search,setSearch]=useState(''),[region,setRegion]=useState('All'),[open,setOpen]=useState(false)
 const filtered=useMemo(()=>rows.filter(r=>(region==='All'||r.region===region)&&`${r.customer} ${r.id}`.toLowerCase().includes(search.toLowerCase())),[search,region])
 return <Box sx={{display:'flex',minHeight:'100vh',bgcolor:'#f5f7fb'}}><CssBaseline/><Drawer variant="permanent" sx={{width:220,'& .MuiDrawer-paper':{width:220,border:0,bgcolor:'#131a2a',color:'#fff'}}}><Toolbar><Dashboard/><Typography sx={{ml:1,fontWeight:700}}>Northstar</Typography></Toolbar><Box sx={{p:2}}>{['Overview','Analytics','Customers','Orders'].map((x,i)=><Box key={x} sx={{p:1.5,borderRadius:2,bgcolor:i?'transparent':'#ffffff16',mb:.5}}>{x}</Box>)}</Box></Drawer>
 <Box sx={{flexGrow:1,minWidth:0}}><AppBar position="static" elevation={0} sx={{bgcolor:'#fff',color:'#131a2a'}}><Toolbar><IconButton sx={{display:{sm:'none'}}} onClick={()=>setOpen(!open)}><Menu/></IconButton><Typography variant="h6" sx={{flexGrow:1,fontWeight:700}}>Analytics overview</Typography><IconButton><Notifications/></IconButton><Avatar sx={{bgcolor:'#6366f1'}}>A</Avatar></Toolbar></AppBar>
 <Box sx={{p:{xs:2,sm:3}}}><Grid container spacing={2}>{kpis.map(k=><Grid key={k.label} size={{xs:12,sm:6,md:3}}><Card elevation={0}><CardContent><Box sx={{display:'flex',justifyContent:'space-between'}}><Box><Typography color="text.secondary">{k.label}</Typography><Typography variant="h5" fontWeight={700}>{k.value}</Typography></Box><Box sx={{color:'#6366f1',bgcolor:'#eef2ff',p:1,borderRadius:2}}>{k.icon}</Box></Box></CardContent></Card></Grid>)}</Grid>
 <Grid container spacing={2} sx={{mt:.5}}><Grid size={{xs:12,md:8}}><Card elevation={0}><CardContent><Typography fontWeight={700}>Revenue trend</Typography><ResponsiveContainer width="100%" height={270}><LineChart data={trend}><CartesianGrid strokeDasharray="3 3"/><XAxis dataKey="m"/><YAxis/><Tooltip/><Line type="monotone" dataKey="v" stroke="#6366f1" strokeWidth={3}/></LineChart></ResponsiveContainer></CardContent></Card></Grid><Grid size={{xs:12,md:4}}><Card elevation={0}><CardContent><Typography fontWeight={700}>Traffic channels</Typography><ResponsiveContainer width="100%" height={270}><PieChart><Pie data={channels} dataKey="value" nameKey="name" innerRadius={55} outerRadius={90} fill="#6366f1" label/><Tooltip/></PieChart></ResponsiveContainer></CardContent></Card></Grid></Grid>
 <Card elevation={0} sx={{mt:2}}><CardContent><Box sx={{display:'flex',gap:2,mb:2,flexWrap:'wrap'}}><Typography variant="h6" sx={{flexGrow:1,fontWeight:700}}>Recent transactions</Typography><TextField size="small" placeholder="Search..." value={search} onChange={e=>setSearch(e.target.value)} InputProps={{startAdornment:<InputAdornment position="start"><Search/></InputAdornment>}}/><Select size="small" value={region} onChange={e=>setRegion(e.target.value)}><MenuItem value="All">All regions</MenuItem>{['North','South','East','West'].map(x=><MenuItem key={x} value={x}>{x}</MenuItem>)}</Select></Box><Box sx={{overflowX:'auto'}}><Table><TableHead><TableRow><TableCell>Invoice</TableCell><TableCell>Customer</TableCell><TableCell>Region</TableCell><TableCell>Status</TableCell><TableCell align="right">Amount</TableCell></TableRow></TableHead><TableBody>{filtered.map(r=><TableRow key={r.id}><TableCell>{r.id}</TableCell><TableCell>{r.customer}</TableCell><TableCell>{r.region}</TableCell><TableCell>{r.status}</TableCell><TableCell align="right">${r.amount.toLocaleString()}</TableCell></TableRow>)}</TableBody></Table></Box></CardContent></Card>
 </Box></Box></Box>
}
export default App
