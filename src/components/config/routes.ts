// مسیر: src/config/routes.ts
type RouteItem = {
    title: string;
    route: string;
  };
  
  const routes: RouteItem[] = [
    { title: "خانه", route: "/" },
    { title: "ویژگی خانه من", route: "/features" },
    { title: "تماس با ما", route: "/contact" },
  ];
  
  export default routes;
  