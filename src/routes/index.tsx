import { RouteObject } from 'react-router-dom';
import RootLayout from '@/layouts/root-layout';
import HomePage from '@/pages/home-page';
import ProductListPage from '@/pages/product-list-page';
import ProductDetailPage from '@/pages/product-detail-page';
import CheckoutPage from '@/pages/checkout-page';
import OrderConfirmationPage from '@/pages/order-confirmation-page';
import AboutPage from '@/pages/about-page';

export const routes: RouteObject[] = [
  {
    path: '/',
    element: <RootLayout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: 'products',
        element: <ProductListPage />,
      },
      {
        path: 'products/:id',
        element: <ProductDetailPage />,
      },
      {
        path: 'category/:category',
        element: <ProductListPage />,
      },
      {
        path: 'season/:season',
        element: <ProductListPage />,
      },
      {
        path: 'checkout',
        element: <CheckoutPage />,
      },
      {
        path: 'order-confirmation',
        element: <OrderConfirmationPage />,
      },
      {
        path: 'about',
        element: <AboutPage />,
      },
    ],
  },
];