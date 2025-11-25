import Image from "next/image";

type Product = {
  name: string;
  size: string;
  price: string;
  imageUrl: string;
  imageAlt: string;
};

const products: Product[] = [
  {
    name: "OKA Refresh",
    size: "1L",
    price: "14,000 Riel ($3.5)",
    imageUrl: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/5ab65424-e9db-415a-9cec-aca086e6c907-lsvindustry-com/assets/images/Ref-1L-4.png",
    imageAlt: "OKA Refresh 1L",
  },
  {
    name: "OKA Refresh",
    size: "3L",
    price: "36,000 Riel ($9)",
    imageUrl: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/5ab65424-e9db-415a-9cec-aca086e6c907-lsvindustry-com/assets/images/Ref-3L-5.png",
    imageAlt: "OKA Refresh 3L",
  },
  {
    name: "OKA Refresh",
    size: "10L",
    price: "80,000 Riel ($20)",
    imageUrl: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/5ab65424-e9db-415a-9cec-aca086e6c907-lsvindustry-com/assets/images/Ref-10L-6.png",
    imageAlt: "OKA Refresh 10L",
  },
  {
    name: "OKA Refresh",
    size: "20L",
    price: "140,000 Riel ($35)",
    imageUrl: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/5ab65424-e9db-415a-9cec-aca086e6c907-lsvindustry-com/assets/images/Ref-20L_edited-7.png",
    imageAlt: "OKA Refresh 20L",
  },
  {
    name: "OKA Bright Clean",
    size: "1L",
    price: "12,000 Riel ($3)",
    imageUrl: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/5ab65424-e9db-415a-9cec-aca086e6c907-lsvindustry-com/assets/images/Bri-1L-8.png",
    imageAlt: "OKA Bright Clean 1L",
  },
  {
    name: "OKA Bright Clean",
    size: "3L",
    price: "30,000 Riel ($7.5)",
    imageUrl: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/5ab65424-e9db-415a-9cec-aca086e6c907-lsvindustry-com/assets/images/Big-3L-9.png",
    imageAlt: "OKA Bright Clean 3L",
  },
  {
    name: "OKA Bright Clean",
    size: "10L",
    price: "64,000 Riel ($16)",
    imageUrl: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/5ab65424-e9db-415a-9cec-aca086e6c907-lsvindustry-com/assets/images/Bri-10L-10.png",
    imageAlt: "OKA Bright Clean 10L",
  },
  {
    name: "OKA Bright Clean",
    size: "20L",
    price: "100,000 Riel ($25)",
    imageUrl: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/5ab65424-e9db-415a-9cec-aca086e6c907-lsvindustry-com/assets/images/Bri-20L_edited-11.png",
    imageAlt: "OKA Bright Clean 20L",
  },
  {
    name: "OKA Zupper Clean",
    size: "3L",
    price: "30,000 Riel ($7.5)",
    imageUrl: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/5ab65424-e9db-415a-9cec-aca086e6c907-lsvindustry-com/assets/images/Zup-5L-12.png",
    imageAlt: "OKA Zupper Clean 3L",
  },
  {
    name: "OKA Zupper Clean",
    size: "10L",
    price: "52,000 Riel ($13)",
    imageUrl: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/5ab65424-e9db-415a-9cec-aca086e6c907-lsvindustry-com/assets/images/Zup-10L-13.png",
    imageAlt: "OKA Zupper Clean 10L",
  },
  {
    name: "OKA Zupper Clean",
    size: "20L",
    price: "92,000 Riel ($23)",
    imageUrl: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/5ab65424-e9db-415a-9cec-aca086e6c907-lsvindustry-com/assets/images/Zup-20L_edited-14.png",
    imageAlt: "OKA Zupper Clean 20L",
  },
];

const ProductGrid = () => {
  return (
    <section className="bg-background pb-20">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {products.map((product, index) => (
            <div key={index} className="text-center group">
              <div className="overflow-hidden">
                <Image
                  src={product.imageUrl}
                  alt={product.imageAlt}
                  width={242}
                  height={277}
                  className="object-contain mx-auto transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="pt-6">
                <p className="text-lg font-light text-black leading-[1.6em]">
                  {product.name}
                </p>
                <p className="text-lg font-light text-black leading-[1.6em]">
                  Content: {product.size}
                </p>
                <p className="text-lg font-light text-black leading-[1.6em]">
                  Price: {product.price}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductGrid;