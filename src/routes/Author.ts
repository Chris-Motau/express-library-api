import { Router, Request, Response} from 'express';
import { body, param, validationResult } from 'express-validator';

const router = Router()

let Authors = [
    {id:1, name: "Chris", surname: "Motau"},
    {id:2, name: "Mahlathini", surname: "Malinga"},
];

router.get("/", (req: Request, res: Response) => {
    res.status(200).json(Authors);
});

router.get("/:id", [param("id").isInt().withMessage("ID mus be an integer")], (req: Request, res: Response) => {
    const errors = validationResult(req);

    console.log(errors, "erreors from express-validator middleware");

    if(!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    const { id } = req.params;
    const author = Authors.find((author) => author.id === parseInt(id));

    if( !author){
        return res.status(404).send("User not found");
    }

    res.status(200).json(author);
}
);

export default router