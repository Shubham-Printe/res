// Simple order service for demo purposes
export const orderService = {
  getOrders: async () => {
    // Return mock data
    return [
      {
        id: 'ORD-001',
        userId: '1',
        items: [
          {
            id: '1',
            productId: '1',
            name: 'Wireless Bluetooth Headphones',
            price: 99.99,
            quantity: 1,
            image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjQwMCIgdmlld0JveD0iMCAwIDQwMCA0MDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iNDAwIiBmaWxsPSIjRjVGNUY1Ii8+CjxjaXJjbGUgY3g9IjIwMCIgY3k9IjE1MCIgcj0iNDAiIGZpbGw9IiNDQ0NDQ0MiLz4KPHJlY3QgeD0iMTAwIiB5PSIyMDAiIHdpZHRoPSIyMDAiIGhlaWdodD0iMTAwIiBmaWxsPSIjQ0NDQ0NDIi8+Cjx0ZXh0IHg9IjIwMCIgeT0iMzUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTk5OTk5IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTQiPldpcmVsZXNzIEhlYWRwaG9uZXM8L3RleHQ+Cjwvc3ZnPg==',
          },
        ],
        total: 99.99,
        shippingAddress: {
          street: '123 Main St',
          city: 'New York',
          state: 'NY',
          zipCode: '10001',
          country: 'USA',
        },
        status: 'delivered',
        paymentMethod: 'Credit Card',
        orderDate: '2024-01-15T10:30:00Z',
        estimatedDelivery: '2024-01-20T00:00:00Z',
        trackingNumber: 'TRK123456789',
      },
    ];
  },

  getOrder: async (orderId: string) => {
    // Return mock order
    return {
      id: orderId,
      userId: '1',
      items: [
        {
          id: '1',
          productId: '1',
          name: 'Wireless Bluetooth Headphones',
          price: 99.99,
          quantity: 1,
          image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjQwMCIgdmlld0JveD0iMCAwIDQwMCA0MDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iNDAwIiBmaWxsPSIjRjVGNUY1Ii8+CjxjaXJjbGUgY3g9IjIwMCIgY3k9IjE1MCIgcj0iNDAiIGZpbGw9IiNDQ0NDQ0MiLz4KPHJlY3QgeD0iMTAwIiB5PSIyMDAiIHdpZHRoPSIyMDAiIGhlaWdodD0iMTAwIiBmaWxsPSIjQ0NDQ0NDIi8+Cjx0ZXh0IHg9IjIwMCIgeT0iMzUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTk5OTk5IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTQiPldpcmVsZXNzIEhlYWRwaG9uZXM8L3RleHQ+Cjwvc3ZnPg==',
        },
      ],
      total: 99.99,
      shippingAddress: {
        street: '123 Main St',
        city: 'New York',
        state: 'NY',
        zipCode: '10001',
        country: 'USA',
      },
      status: 'delivered',
      paymentMethod: 'Credit Card',
      orderDate: '2024-01-15T10:30:00Z',
      estimatedDelivery: '2024-01-20T00:00:00Z',
      trackingNumber: 'TRK123456789',
    };
  },
};