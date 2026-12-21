import express from "express";
import fs from 'node:fs'
import path from 'node:path'
import {validationDinosaur, validationDinosaurUpdate} from "./middleware/dinosaurValidation.js";
import { error } from "node:console";

const app = express()
const PORT = 3001
const FILE_PATH = path.resolve("data", "dinosaurs.json");

export function loadDinosaurs(){
    const contents = fs.readFileSync(FILE_PATH)
    return JSON.parse(contents)
}
export function saveDinosaurs(Dinosaurs){
    const json = JSON.stringify(Dinosaurs, null, 4)
    fs.writeFileSync(FILE_PATH, json, "utf-8")
}

app.use(express.json())


app.get("/", (req, res)=>{
    res.send("Dino API")
});

app.get("/dinosaurs/statistics", (req, res)=>{
    const dinosaurs = loadDinosaurs();
    let period_counts = {}
    let diet_counts = {}
    let canfly = 0
    let longdino;
    let heavydino;
    for(let d of dinosaurs){
        if(period_counts[d.period]){
            period_counts[d.period] += 1
        }else{
            period_counts[d.period] = 1;
        }

    }
    for(let d of dinosaurs){
        if(diet_counts[d.diet]){
            diet_counts[d.diet] += 1
        }else{
            diet_counts[d.diet] = 1;
        }

    }
    for(let d of dinosaurs){
        if(d.can_fly){
            canfly += 1
    }
}
    for(let d of dinosaurs){
        if(!longdino){
            longdino = d;
            continue;
        }
        if(d.length_m > longdino.length_m){
            longdino = d;
        }
    }
    for(let d of dinosaurs){
        if(!heavydino){
            heavydino = d;
            continue;
        }
        if(d.weight_kg > longdino.weight_kg){
            heavydino = d;
        }
    }
    res.json({"count of dinosaurs": dinosaurs.length, "period_counts": period_counts, "diet_count": diet_counts, "flying_dinosaurs": canfly, "Longest dino": longdino.name, "heaviest dino": heavydino.name})
})

app.get("/dinosaurs/:id", (req, res)=>{
    let id = Number(req.params.id);
    const dinosaurs = loadDinosaurs();
    const dinosaur = dinosaurs.find((d) => d.dinosaur_id === id)
    if(!dinosaur){
        return res.status(404).json({error: "dinosaur not found"})
    }
    res.json(dinosaur);
})

app.get("/dinosaurs", (req, res)=>{
    console.log(req.query)

    const {discovery_year, name} = req.query;
    let dinosaurs = loadDinosaurs()
    if(discovery_year){
        const discoveryyear = Number(discovery_year);
        dinosaurs = dinosaurs.filter((d) => d.discovery_year === discoveryyear.toLowerCase())
    }
    if(name){
        dinosaurs = dinosaurs.filter((d) => d.name.toLowerCase() === name.toLowerCase())
    }
    res.json(dinosaurs);
})

app.post("/dinosaurs", validationDinosaur,(req, res)=>{
    const {name, period, diet, length_m, weight_kg, discovery_year, can_fly} = req.body ?? {}
    const dinosaur =loadDinosaurs()
    const dinoid = dinosaur.map(d=>d.dinosaur_id);
    const nextId = Math.max(...dinoid) + 1
    const newDinosaur = {
        dinosaur_id: nextId,
        name: name.trim(),
        period: period.trim(),
        diet: diet.trim(),
        length_m,
        weight_kg,
        discovery_year,
        can_fly
    }
    dinosaur.push(newDinosaur);saveDinosaurs(dinosaur)
})

app.patch("/dinosaurs/:id", validationDinosaurUpdate, (req,res)=>{
    const dinosaurs = loadDinosaurs()
    const dinosaur_id = Number(req.params.id)
    const dinosaur = dinosaurs.find((d) => d.dinosaur_id === dinosaur_id)
    if(!dinosaur){
        return res.status(404).json({error: "dino not found"})
    }
    const {  name, period, diet, length_m, weight_kg, discovery_year, can_fly } = req.body ?? {};
        if (name !== undefined) dinosaur_id.name = name.trim();
    if (period !== undefined) dinosaur.period = last_name.trim();
    if (length_m !== undefined) dinosaur.length_m = length_m;
    if (weight_kg !== undefined) dinosaur.weight_kg = weight_kg;
    if (discovery_year !== undefined) dinosaur.discovery_year = discovery_year;
    if (can_fly !== undefined) dinosaur.can_fly = can_fly;
    saveDinosaurs(dinosaurs);
    res.json(dinosaur)
})

app.delete("/dinosaurs/:id", (req, res)=>{
    const id = Number(req.params.id);
    if(!Number.isInteger(id) || id <1){
        return res.status(400).json({error: "Invalid dino id"})
    } else{
    const Dinosaurs = loadDinosaurs();
    const index = Dinosaurs.findIndex(d=>d.dinosaur_id === id)
    if(index === -1){
        return res.status(404).json({error: "Dino not found"})
    }
    const deleteDinosaur = Dinosaurs.splice(index,1)[0]
    saveDinosaurs(Dinosaurs)
    res.json({message: "dino deleted succesfully", deleted: deleteDinosaur})
    }
}
)


app.listen(PORT, ()=>{
    console.log(`Server running at http://localhost:${PORT}`);
});