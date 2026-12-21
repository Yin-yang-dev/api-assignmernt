import { loadDinosaurs, saveDinosaurs } from "../servers.js";
function validationDinosaur(req, res, next) {
  const { name, period, diet, length_m, weight_kg, discovery_year, can_fly } =
    req.body ?? {};
  if (
    typeof name !== "string" ||
    name.trim() === "" ||
    typeof period !== "string" ||
    period.trim() === "" ||
    typeof diet !== "string" ||
    diet.trim() === "" ||
    !Number.isInteger(length_m) ||
    length_m <= 0 ||
    !Number.isInteger(weight_kg) ||
    weight_kg <= 0 ||
    !Number.isInteger(discovery_year) ||
    discovery_year <= 0 ||
    typeof can_fly !== "boolean"
  ){
    return res.status(404).json({error: "Invalid dinosaur information"})
  }
  next()
  return res.status(201).json({message: "Successful"})
}

function validationDinosaurUpdate(req, res, next){
     const dinosaurs = loadDinosaurs()
    const dinosaur_id = Number(req.params.id)
    const dinosaur = dinosaurs.find((d) => d.dinosaur_id === dinosaur_id)

       const {  name, period, diet, length_m, weight_kg, discovery_year, can_fly } = req.body ?? {};
    if (name === undefined && period === undefined && diet === undefined && length_m === undefined && weight_kg === undefined && discovery_year === undefined && can_fly === undefined) {
        return res.status(400).json({ error: "No valid fields provided" });
    }
    if (name !== undefined && (typeof name !== "string" || name.trim() === "")) {
        return res.status(400).json({ error: "Invalid name" });
    }
    if (period !== undefined && (typeof period !== "string" || period.trim() === "")) {
        return res.status(400).json({ error: "Invalid period" });
    }
    if (diet !== undefined && (typeof diet !== "string" || diet.trim() === "")) {
        return res.status(400).json({ error: "Invalid diet" });
    }
    if (length_m !== undefined && (!Number.isInteger(length_m) || length_m <= 0)) {
        return res.status(400).json({ error: "Invalid length" });
    }
    if (weight_kg !== undefined && (!Number.isInteger(weight_kg) || weight_kg <= 0)) {
        return res.status(400).json({ error: "Invalid weight" });
    }
    if (discovery_year !== undefined && (!Number.isInteger(discovery_year) || discovery_year <= 0)) {
        return res.status(400).json({ error: "Invalid discovery year" });
    }
    if (can_fly !== undefined && (typeof can_fly !== "boolean")) {
        return res.status(400).json({ error: "invalid fly data" });
    }

    // saveDinosaurs(dinosaur);
    // res.json(dinosaur);
    // res.status(201).json({Erro})
    next()
  
  }


  export {validationDinosaur, validationDinosaurUpdate}
