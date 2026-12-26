f=require('fs');e=process.env;i=e.MAKEFUN_INPUT_DIR;n=''+f.readdirSync(i)
f.writeFileSync(e.MAKEFUN_OUTPUT_DIR+'/'+n.slice(0,-2)+'out',`${f.readFileSync(i+'/'+n)}`.replace(/([^\n]*)\n|([^\n]+)/g,(_,a,b=a)=>[...b].reverse().join``+`
`))
