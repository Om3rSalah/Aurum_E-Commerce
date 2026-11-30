import prisma from '../config/db.js';


export const getAllProducts = async ( req , res ) => {
  const TARGET_CATEGORY_SLUGS = [
    'linen-tops',
    'casual-polos',
    'oversized-tees',
    'shirts-tunics',
  ];
    const products = await prisma.product.findMany({
      where:{
        category:{
          slug:{
            in:TARGET_CATEGORY_SLUGS
          }
        }
      },
    include: {
    variants: true,
    images: true,
    category: true,
  },
    });
    return res.status(200).json(products);
}


export const getAllAccessories = async (req, res) => {
  const TARGET_CATEGORY_SLUGS = [
    'sunglasses-eyewear',
    'bags-backpacks',
    'belts-leather-goods',
    'hats-caps',
  ];
  try {

    const products = await prisma.product.findMany({
      where: {
        category: {
          slug: {
            in: TARGET_CATEGORY_SLUGS,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
      include: {
        category: true,
        images: {
          orderBy: {
            isPrimary: 'desc', // الصورة الرئيسية تظهر أولاً
          },
        },
        variants: true,
      },
    });

    return res.status(200).json({
      success: true,
      count: products.length,
      data: products,
    });
  } catch (error) {
    console.error('❌ Error fetching products by categories:', error);
    return res.status(500).json({
      success: false,
      message: 'An error occurred while fetching products by categories.',
    });
  }
};

export const getProductBySlug = async (req, res) => {
    try{
      const { slug } = req.params;
      const product = await prisma.product.findUnique({
        where:{
          slug: slug
        },
        include:{
          category:true,
          variants:true,
          images:true
        }
      })

      res.status(200).json({ ...product });

    }catch(err){
      console.error('Error Fetching Product by Slug:',err);
    }
    

}

export const getSimilarProducts = async ( req , res ) => {
  try{
      const { slug } = req.params;
      const product = await prisma.product.findUnique({
        where:{
          slug:slug
        },
        include:{
          category:true
        }
      })
      const similarProducts = await prisma.product.findMany({
        where:{
          category:{
            slug:product.category.slug
          },
          slug:{
            not:slug
          }
        },
        include:{
          category:true,
          images:true
        }
      })

      res.status(200).json([...similarProducts])
  }catch(err){
    console.log(err)
  }
}

export const getProducts = async (req, res) => {
  try {
    const {
      search,
      category,
      size,
      color,
      minPrice,
      maxPrice,
    } = req.query;

    const page = Math.max(1, Number(req.query.page) || 1);

    // Convert query values to arrays
    const categories = category
      ? Array.isArray(category) ? category : [category]
      : [];

    const sizes = size
      ? Array.isArray(size) ? size : [size]
      : [];

    const colors = color
      ? Array.isArray(color) ? color : [color]
      : [];

    // Validate price
    const min = minPrice !== undefined ? Number(minPrice) : undefined;
    const max = maxPrice !== undefined ? Number(maxPrice) : undefined;

    if (
      (min !== undefined && !Number.isFinite(min)) ||
      (max !== undefined && !Number.isFinite(max))
    ) {
      return res.status(400).json({
        success: false,
        message: 'Invalid price range',
      });
    }

    const where = {
  isArchived: false,

  ...(search && {
    OR: [
      { name: { contains: search, mode: 'insensitive' } },
      { description: { contains: search, mode: 'insensitive' } },
    ],
  }),

  ...(categories.length > 0 && {
    category: {
      name: { in: categories },
    },
  }),

  ...((sizes.length > 0 || colors.length > 0) && {
    variants: {
      some: {
        ...(sizes.length > 0 && { size: { in: sizes } }),
        ...(colors.length > 0 && { color: { in: colors } }),
      },
    },
  }),

  ...((min !== undefined || max !== undefined) && {
    basePrice: {
      ...(min !== undefined && { gte: min }),
      ...(max !== undefined && { lte: max }),
    },
  }),
};

    const products = await prisma.product.findMany({
      where: where,
      skip: (page - 1) * 6, // Assuming 6 products per page
      take: 6,

      include: {
        category: true,
        variants: true,
        images: true,
      },

    });

    res.status(200).json({
      success: true,
      totalProducts: await prisma.product.count({ where }),
      products,
    });

  } catch (error) {
    console.error('Get Products Error:', error);

    res.status(500).json({
      success: false,
      message: 'Failed to fetch products',
    });
  }
};