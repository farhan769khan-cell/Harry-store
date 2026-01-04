import { cn } from '@/lib/utils';
import { Link, useLocation } from 'react-router-dom';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from '@/components/ui/navigation-menu';
import { ShirtIcon, Layers3Icon, LeafIcon, SunIcon, CloudSnowIcon, WalletIcon } from 'lucide-react';

export function MainNav({ className }: React.HTMLAttributes<HTMLElement>) {
  const location = useLocation();
  
  return (
    <div className={cn('flex items-center space-x-4 lg:space-x-6', className)}>
      <NavigationMenu>
        <NavigationMenuList>
          <NavigationMenuItem>
            <Link to="/">
              <NavigationMenuLink 
                className={navigationMenuTriggerStyle()}
                active={location.pathname === '/'}
              >
                Home
              </NavigationMenuLink>
            </Link>
          </NavigationMenuItem>
          
          <NavigationMenuItem>
            <NavigationMenuTrigger>Shop</NavigationMenuTrigger>
            <NavigationMenuContent>
              <ul className="grid gap-3 p-4 md:w-[400px] lg:w-[500px] lg:grid-cols-2">
                <li className="row-span-3">
                  <Link to="/products">
                    <NavigationMenuLink
                      className="flex h-full w-full select-none flex-col justify-end rounded-md bg-gradient-to-b from-neutral-50 to-neutral-100 p-6 no-underline outline-none focus:shadow-md dark:from-neutral-900 dark:to-neutral-800"
                    >
                      <Layers3Icon className="h-6 w-6" />
                      <div className="mb-2 mt-4 text-lg font-medium">
                        All Products
                      </div>
                      <p className="text-sm leading-tight text-muted-foreground">
                        Browse our entire collection of premium clothing and accessories
                      </p>
                    </NavigationMenuLink>
                  </Link>
                </li>
                <li>
                  <Link to="/category/shirts">
                    <NavigationMenuLink className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground">
                      <div className="flex items-center">
                        <ShirtIcon className="h-4 w-4 mr-2" />
                        <div className="text-sm font-medium leading-none">Tops & Shirts</div>
                      </div>
                      <p className="line-clamp-2 text-xs leading-snug text-muted-foreground">
                        T-shirts, shirts, blouses and more
                      </p>
                    </NavigationMenuLink>
                  </Link>
                </li>
                <li>
                  <Link to="/category/pants">
                    <NavigationMenuLink className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground">
                      <div className="text-sm font-medium leading-none">Pants & Bottoms</div>
                      <p className="line-clamp-2 text-xs leading-snug text-muted-foreground">
                        Jeans, trousers, shorts and skirts
                      </p>
                    </NavigationMenuLink>
                  </Link>
                </li>
                <li>
                  <Link to="/category/accessories">
                    <NavigationMenuLink className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground">
                      <div className="text-sm font-medium leading-none">Accessories</div>
                      <p className="line-clamp-2 text-xs leading-snug text-muted-foreground">
                        Hats, scarves, belts and more
                      </p>
                    </NavigationMenuLink>
                  </Link>
                </li>
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>
          
          <NavigationMenuItem>
            <NavigationMenuTrigger>Seasons</NavigationMenuTrigger>
            <NavigationMenuContent>
              <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                <li>
                  <Link to="/season/spring">
                    <NavigationMenuLink className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground">
                      <div className="flex items-center">
                        <LeafIcon className="h-4 w-4 mr-2 text-green-500" />
                        <div className="text-sm font-medium leading-none">Spring Collection</div>
                      </div>
                      <p className="line-clamp-2 text-xs leading-snug text-muted-foreground">
                        Fresh, lightweight clothing for the spring season
                      </p>
                    </NavigationMenuLink>
                  </Link>
                </li>
                <li>
                  <Link to="/season/summer">
                    <NavigationMenuLink className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground">
                      <div className="flex items-center">
                        <SunIcon className="h-4 w-4 mr-2 text-amber-500" />
                        <div className="text-sm font-medium leading-none">Summer Collection</div>
                      </div>
                      <p className="line-clamp-2 text-xs leading-snug text-muted-foreground">
                        Breezy, colorful outfits for warm summer days
                      </p>
                    </NavigationMenuLink>
                  </Link>
                </li>
                <li>
                  <Link to="/season/fall">
                    <NavigationMenuLink className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground">
                      <div className="flex items-center">
                        <WalletIcon className="h-4 w-4 mr-2 text-orange-500" />
                        <div className="text-sm font-medium leading-none">Fall Collection</div>
                      </div>
                      <p className="line-clamp-2 text-xs leading-snug text-muted-foreground">
                        Warm, layered clothing in rich autumn colors
                      </p>
                    </NavigationMenuLink>
                  </Link>
                </li>
                <li>
                  <Link to="/season/winter">
                    <NavigationMenuLink className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground">
                      <div className="flex items-center">
                        <CloudSnowIcon className="h-4 w-4 mr-2 text-blue-500" />
                        <div className="text-sm font-medium leading-none">Winter Collection</div>
                      </div>
                      <p className="line-clamp-2 text-xs leading-snug text-muted-foreground">
                        Cozy, insulated clothing to keep you warm
                      </p>
                    </NavigationMenuLink>
                  </Link>
                </li>
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>
          
          <NavigationMenuItem>
            <Link to="/about">
              <NavigationMenuLink 
                className={navigationMenuTriggerStyle()}
                active={location.pathname === '/about'}
              >
                About
              </NavigationMenuLink>
            </Link>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    </div>
  );
}