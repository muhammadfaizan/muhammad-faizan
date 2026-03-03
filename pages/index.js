import fs from 'fs'
import path from 'path'
import VSCodeShell from '../components/vscode/VSCodeShell'

export default function Home({ skills }) {
  return <VSCodeShell skills={skills} />
}

export async function getStaticProps(){
  const p = path.join(process.cwd(),'public','skills.json')
  let skills = []
  try{
    const raw = fs.readFileSync(p,'utf8')
    skills = JSON.parse(raw).skills || []
  }catch(e){/* ignore */}

  return { props: { skills } }
}
