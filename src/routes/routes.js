import { Router } from "express";
const routes = Router();
import categoriaRoutes from "./categoriaRoutes.js"
import produtoRoutes from "./produtoRoutes.js";
import clienteRoutes from "./clienteRoutes.js";
import pedidoRoutes from "./pedidoRoutes.js";

routes.use('/clientes', clienteRoutes)
routes.use('/categoria', categoriaRoutes)
routes.use('/produtos', produtoRoutes)
routes.use('/pedidos', pedidoRoutes)


export default routes