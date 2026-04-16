import { createDrawerNavigator } from "@react-navigation/drawer";
import PaginaInicialScreen from "../screens/PaginaInicialScreen";
import ReceitasScreen from "../screens/ReceitasScreen";

const Drawer = createDrawerNavigator();

export default function DrawerRoutes() {
    return (
        <Drawer.Navigator>
            <Drawer.Screen name="Pagina Inicial" component={PaginaInicialScreen} />
            <Drawer.Screen name="Receitas" component={ReceitasScreen} />
        </Drawer.Navigator>
    );
}