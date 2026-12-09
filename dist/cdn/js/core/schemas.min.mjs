import{z as e}from"zod";var a=e.object({entidad:e.string(),id:e.coerce.string(),score:e.number().nullable().optional()});export{a as HallazgoSchema};
