let appData = {
    products: [
        {
            id: 'p1',
            title: 'Terracotta Vase Set',
            category: 'pottery',
            price: 85.00,
            image: 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            hoverImage: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            artist: 'Elena Rossi',
            artistId: 'a1',
            description: 'Hand-thrown terracotta vases featuring a raw, unglazed finish that highlights the natural beauty of the earth. Fired at high temperatures for durability, these minimalist pieces are perfect for displaying dried botanicals or standing elegantly on their own.',
            popular: true,
            isNew: false,
            status: 'approved',
            rating: 4.8,
            reviews: [
                { id: 'r1', user: 'Julia S.', rating: 5, date: 'Mar 15, 2026', text: 'Stunning vases. Just as described!' },
                { id: 'r2', user: 'Mark T.', rating: 4, date: 'Feb 10, 2026', text: 'Beautiful, but smaller than expected.' }
            ]
        },
        {
            id: 'p2',
            title: 'Abstract Earth Canvas',
            category: 'paintings',
            price: 240.00,
            image: 'https://images.unsplash.com/photo-1579783901586-d88db74b4fe4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            hoverImage: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            artist: 'Marcus Chen',
            artistId: 'a2',
            description: 'Original acrylic painting on canvas. Using a custom palette knife technique, Marcus layers earthy tones of ochre, burnt sienna, and raw umber to create a textured landscape that evokes feelings of groundedness and connection to nature.',
            popular: true,
            isNew: true,
            status: 'approved',
            rating: 5.0,
            reviews: [
                { id: 'r3', user: 'David W.', rating: 5, date: 'Mar 28, 2026', text: 'Absolutely mesmerizing.' }
            ]
        },
        {
            id: 'p3',
            title: 'Woven Wall Hanging',
            category: 'decor',
            price: 120.00,
            image: 'https://images.unsplash.com/photo-1522055536551-78fb2a37e112?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            hoverImage: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            artist: 'Sarah Jenkins',
            artistId: 'a3',
            description: 'A large-scale macrame wall hanging crafted from 100% organic cotton cord. Intricate knotting patterns give way to dramatic, flowing fringe, adding texture and warmth to any minimalist space.',
            popular: false,
            isNew: true,
            status: 'approved',
            rating: 4.5,
            reviews: []
        },
        {
            id: 'p4',
            title: 'Speckled Ceramic Mug',
            category: 'pottery',
            price: 35.00,
            image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            hoverImage: 'https://images.unsplash.com/photo-1572297645167-734eb101afde?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            artist: 'Elena Rossi',
            artistId: 'a1',
            description: 'Start your morning right with this ergonomic wheel-thrown mug. The cream glaze features natural iron speckling that develops uniquely during the firing process, making every single mug one-of-a-kind.',
            popular: true,
            isNew: false,
            status: 'approved',
            rating: 4.9,
            reviews: []
        },
        {
            id: 'p5',
            title: 'Walnut Candle Holder',
            category: 'decor',
            price: 65.00,
            image: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            hoverImage: 'https://images.unsplash.com/photo-1603006899797-29007c578491?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            artist: 'David Miller',
            artistId: 'a4',
            description: 'Turned on a traditional lathe from sustainably sourced black walnut. The rich, dark grain is enhanced with a natural beeswax finish that protects the wood while leaving a silky smooth tactile feel.',
            popular: false,
            isNew: false,
            status: 'approved',
            rating: 4.7,
            reviews: []
        },
        {
            id: 'p6',
            title: 'Minimalist Line Art',
            category: 'paintings',
            price: 150.00,
            image: 'https://images.unsplash.com/photo-1581337204873-ef36aa186caa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            hoverImage: 'https://images.unsplash.com/photo-1536924940846-227afb31e2a5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            artist: 'Marcus Chen',
            artistId: 'a2',
            description: 'A striking single-line portrait drawn with archival ink on heavy cotton rag paper. Framed in solid oak, this piece brings a sophisticated, understated elegance to modern interiors.',
            popular: true,
            isNew: true,
            status: 'approved',
            rating: 5.0,
            reviews: []
        }
    ],
    
    artists: [
        {
            id: 'a1',
            name: 'Elena Rossi',
            specialty: 'Master Potter',
            image: 'https://images.unsplash.com/photo-1550186985-718f45f94a8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            bio: 'Based in a sunlit studio in Tuscany, Elena combines traditional wheel-throwing techniques with modern shapes. She sources local clay and mixes her own glazes to ensure every piece is thoroughly unique. Her work explores the tension between fragile forms and functional durability.',
            followers: 1240,
            isFeatured: false,
            isUserFollowing: false
        },
        {
            id: 'a2',
            name: 'Marcus Chen',
            specialty: 'Contemporary Painter',
            image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            bio: 'Marcus is captivated by the raw textures found in nature. By combining acrylics, sand, and crushed minerals, his canvases become topographical maps of emotion. After abandoning a corporate career in 2018, he fully dedicated himself to expressing the quiet beauty of the natural world.',
            followers: 3450,
            isFeatured: true,
            isUserFollowing: true
        },
        {
            id: 'a3',
            name: 'Sarah Jenkins',
            specialty: 'Textile Artist',
            image: 'https://images.unsplash.com/photo-1551843073-4a9a5b6fcd5f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            bio: 'Sarah weaves intricate stories through locally sourced fibers. Entirely self-taught, she views her large-scale macrame and weaving projects as meditative practices. She is passionate about sustainable art, using only natural dyes and deadstock yarns.',
            followers: 890,
            isFeatured: false,
            isUserFollowing: false
        },
        {
            id: 'a4',
            name: 'David Miller',
            specialty: 'Woodworker',
            image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            bio: 'David crafts minimal and functional wood pieces from sustainably sourced timber. His focus is on letting the natural grain and beauty of the wood speak for itself.',
            followers: 430,
            isFeatured: false,
            isUserFollowing: false
        }
    ],

    testimonials: [
        {
            id: 't1',
            text: "The terracotta vases I received are breathtaking. You can quite literally feel the human touch in every curve. They completely transformed my dining room.",
            author: "Julia S.",
            role: "Interior Designer"
        },
        {
            id: 't2',
            text: "I purchased an abstract piece by Marcus, and it has become the anchor of my living space. The texture and depth of the colors bring such warmth to the room.",
            author: "Michael T.",
            role: "Art Collector"
        },
        {
            id: 't3',
            text: "Beautiful craftsmanship. The difference between mass-produced and handmade is striking when you hold these pieces. Will definitely be ordering again.",
            author: "Emma R.",
            role: "Verified Buyer"
        }
    ]
};

// Global Store for current User Context
let currentUser = null; 
// currentUser shape: { id: 'u1', name: 'Demo Artist', email: 'artist@craftaura.com', role: 'artist', artistId: 'a1' }
