# Lab 6.1: Reflection

**1. How does TypeScript enforce type safety in this object-oriented program?**

TypeScript enforces type safety by setting type declarations upfront and checking them when the code is compiled with `npx tsc` which happens before the program ever runs. For example, `price` is declared as a `number` in the `Product` class, so passing `"1200"` as a string causes a compile error instead of a bug at runtime. 

**2. How did inheritance reduce code duplication for `PhysicalProduct` and `DigitalProduct`?**

Inheritance reduced code duplication by putting everything the products share in the `Product` class once. Everything every product has (the `sku`, `name`, and `price` properties, the constructor, and both methods) lives in the `Product` class, and `PhysicalProduct` and `DigitalProduct` pick all of it up just by using `extends Product`. That means each subclass only holds what makes it different: a weight or a file size, a getter, and a specific tax rule. If I need to change something every product has, I only change it in one place.

**3. What are the benefits of using encapsulation and access modifiers (`public`, `private`, `protected`) in this context?**

Encapsulation controls who can see and change each piece of a product, so the data stays protected. In my `Product` class I used `public name`, `protected price`, and `private sku`. The benefit is that outside code can't change the price directly, so it can't be changed by accident.
 
**4. If you had to add a new type of product (e.g., a `SubscriptionProduct`), how would polymorphism make this extension straightforward?**

If I had to add a new type of product, polymorphism makes the extension straightforward because I could reuse everything that already works with a `Product`. I would only need to create a `SubscriptionProduct` class that uses `extends Product`, give it its own `displayDetails()` and its own `getPriceWithTax()` to account for its tax rate, and add it to the `products` array in `main.ts`.