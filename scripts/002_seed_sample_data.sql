-- Insert sample categories
INSERT INTO public.categories (name, name_ar, description, image_url, sort_order) VALUES
('Grilled Meats', 'اللحوم المشوية', 'Fresh grilled meats and kebabs', '/placeholder.svg?height=200&width=300', 1),
('Chicken Dishes', 'أطباق الدجاج', 'Delicious grilled and roasted chicken', '/placeholder.svg?height=200&width=300', 2),
('Seafood', 'المأكولات البحرية', 'Fresh grilled fish and seafood', '/placeholder.svg?height=200&width=300', 3),
('Appetizers', 'المقبلات', 'Traditional Middle Eastern appetizers', '/placeholder.svg?height=200&width=300', 4),
('Salads', 'السلطات', 'Fresh and healthy salads', '/placeholder.svg?height=200&width=300', 5),
('Beverages', 'المشروبات', 'Hot and cold beverages', '/placeholder.svg?height=200&width=300', 6),
('Desserts', 'الحلويات', 'Traditional Middle Eastern desserts', '/placeholder.svg?height=200&width=300', 7);

-- Insert sample menu items for Grilled Meats
INSERT INTO public.menu_items (category_id, name, name_ar, description, description_ar, price, image_url, is_featured, preparation_time, spice_level) 
SELECT 
  c.id,
  'Mixed Grill Platter',
  'مشكل مشاوي',
  'A generous platter of mixed grilled meats including lamb, beef, and chicken',
  'طبق كبير من المشاوي المختلطة يشمل لحم الخروف واللحم البقري والدجاج',
  85.00,
  '/placeholder.svg?height=300&width=400',
  true,
  25,
  2
FROM public.categories c WHERE c.name = 'Grilled Meats';

INSERT INTO public.menu_items (category_id, name, name_ar, description, description_ar, price, image_url, preparation_time, spice_level) 
SELECT 
  c.id,
  'Lamb Kofta',
  'كفتة لحم الخروف',
  'Seasoned ground lamb grilled to perfection',
  'لحم خروف مفروم متبل ومشوي بإتقان',
  45.00,
  '/placeholder.svg?height=300&width=400',
  20,
  2
FROM public.categories c WHERE c.name = 'Grilled Meats';

INSERT INTO public.menu_items (category_id, name, name_ar, description, description_ar, price, image_url, preparation_time, spice_level) 
SELECT 
  c.id,
  'Beef Kebab',
  'كباب لحم بقري',
  'Tender beef cubes marinated and grilled',
  'قطع لحم بقري طرية متبلة ومشوية',
  55.00,
  '/placeholder.svg?height=300&width=400',
  22,
  3
FROM public.categories c WHERE c.name = 'Grilled Meats';

INSERT INTO public.menu_items (category_id, name, name_ar, description, description_ar, price, image_url, preparation_time, spice_level) 
SELECT 
  c.id,
  'Lamb Chops',
  'ريش خروف',
  'Premium lamb chops grilled with herbs',
  'ريش خروف فاخرة مشوية بالأعشاب',
  75.00,
  '/placeholder.svg?height=300&width=400',
  30,
  2
FROM public.categories c WHERE c.name = 'Grilled Meats';

-- Insert sample menu items for Chicken Dishes
INSERT INTO public.menu_items (category_id, name, name_ar, description, description_ar, price, image_url, is_featured, preparation_time, spice_level) 
SELECT 
  c.id,
  'Whole Grilled Chicken',
  'دجاج مشوي كامل',
  'Whole chicken marinated in special spices and grilled',
  'دجاج كامل متبل بالبهارات الخاصة ومشوي',
  65.00,
  '/placeholder.svg?height=300&width=400',
  true,
  35,
  2
FROM public.categories c WHERE c.name = 'Chicken Dishes';

INSERT INTO public.menu_items (category_id, name, name_ar, description, description_ar, price, image_url, preparation_time, spice_level) 
SELECT 
  c.id,
  'Chicken Shawarma',
  'شاورما دجاج',
  'Sliced marinated chicken with garlic sauce',
  'شرائح دجاج متبلة مع صلصة الثوم',
  35.00,
  '/placeholder.svg?height=300&width=400',
  18,
  1
FROM public.categories c WHERE c.name = 'Chicken Dishes';

INSERT INTO public.menu_items (category_id, name, name_ar, description, description_ar, price, image_url, preparation_time, spice_level) 
SELECT 
  c.id,
  'Chicken Tikka',
  'تكة دجاج',
  'Marinated chicken pieces grilled on skewers',
  'قطع دجاج متبلة مشوية على الأسياخ',
  40.00,
  '/placeholder.svg?height=300&width=400',
  20,
  3
FROM public.categories c WHERE c.name = 'Chicken Dishes';

-- Insert sample menu items for Seafood
INSERT INTO public.menu_items (category_id, name, name_ar, description, description_ar, price, image_url, preparation_time, spice_level) 
SELECT 
  c.id,
  'Grilled Salmon',
  'سلمون مشوي',
  'Fresh salmon fillet grilled with lemon and herbs',
  'فيليه سلمون طازج مشوي بالليمون والأعشاب',
  80.00,
  '/placeholder.svg?height=300&width=400',
  25,
  1
FROM public.categories c WHERE c.name = 'Seafood';

INSERT INTO public.menu_items (category_id, name, name_ar, description, description_ar, price, image_url, preparation_time, spice_level) 
SELECT 
  c.id,
  'Grilled Sea Bass',
  'قاروص مشوي',
  'Whole sea bass grilled with Mediterranean spices',
  'قاروص كامل مشوي بالبهارات المتوسطية',
  70.00,
  '/placeholder.svg?height=300&width=400',
  30,
  2
FROM public.categories c WHERE c.name = 'Seafood';

INSERT INTO public.menu_items (category_id, name, name_ar, description, description_ar, price, image_url, preparation_time, spice_level) 
SELECT 
  c.id,
  'Grilled Shrimp',
  'جمبري مشوي',
  'Large shrimp grilled with garlic and butter',
  'جمبري كبير مشوي بالثوم والزبدة',
  60.00,
  '/placeholder.svg?height=300&width=400',
  15,
  2
FROM public.categories c WHERE c.name = 'Seafood';

-- Insert sample menu items for Appetizers
INSERT INTO public.menu_items (category_id, name, name_ar, description, description_ar, price, image_url, preparation_time, spice_level) 
SELECT 
  c.id,
  'Hummus',
  'حمص',
  'Creamy chickpea dip with tahini and olive oil',
  'غموس الحمص الكريمي بالطحينة وزيت الزيتون',
  18.00,
  '/placeholder.svg?height=300&width=400',
  10,
  0
FROM public.categories c WHERE c.name = 'Appetizers';

INSERT INTO public.menu_items (category_id, name, name_ar, description, description_ar, price, image_url, preparation_time, spice_level) 
SELECT 
  c.id,
  'Baba Ganoush',
  'بابا غنوج',
  'Smoky grilled eggplant dip with tahini',
  'غموس الباذنجان المشوي المدخن بالطحينة',
  20.00,
  '/placeholder.svg?height=300&width=400',
  12,
  0
FROM public.categories c WHERE c.name = 'Appetizers';

INSERT INTO public.menu_items (category_id, name, name_ar, description, description_ar, price, image_url, preparation_time, spice_level) 
SELECT 
  c.id,
  'Mixed Pickles',
  'مخلل مشكل',
  'Assorted pickled vegetables',
  'خضار مخللة متنوعة',
  15.00,
  '/placeholder.svg?height=300&width=400',
  5,
  1
FROM public.categories c WHERE c.name = 'Appetizers';

INSERT INTO public.menu_items (category_id, name, name_ar, description, description_ar, price, image_url, preparation_time, spice_level) 
SELECT 
  c.id,
  'Grilled Halloumi',
  'جبنة حلوم مشوية',
  'Grilled halloumi cheese with herbs',
  'جبنة حلوم مشوية بالأعشاب',
  25.00,
  '/placeholder.svg?height=300&width=400',
  8,
  0
FROM public.categories c WHERE c.name = 'Appetizers';

-- Insert sample menu items for Salads
INSERT INTO public.menu_items (category_id, name, name_ar, description, description_ar, price, image_url, preparation_time, spice_level) 
SELECT 
  c.id,
  'Fattoush',
  'فتوش',
  'Mixed greens with crispy bread and sumac dressing',
  'خضار ورقية مع الخبز المقرمش وتتبيلة السماق',
  28.00,
  '/placeholder.svg?height=300&width=400',
  10,
  0
FROM public.categories c WHERE c.name = 'Salads';

INSERT INTO public.menu_items (category_id, name, name_ar, description, description_ar, price, image_url, preparation_time, spice_level) 
SELECT 
  c.id,
  'Tabbouleh',
  'تبولة',
  'Fresh parsley salad with tomatoes and bulgur',
  'سلطة البقدونس الطازجة مع الطماطم والبرغل',
  25.00,
  '/placeholder.svg?height=300&width=400',
  12,
  0
FROM public.categories c WHERE c.name = 'Salads';

INSERT INTO public.menu_items (category_id, name, name_ar, description, description_ar, price, image_url, preparation_time, spice_level) 
SELECT 
  c.id,
  'Rocca Salad',
  'سلطة الجرجير',
  'Arugula salad with pomegranate and walnuts',
  'سلطة الجرجير بالرمان والجوز',
  30.00,
  '/placeholder.svg?height=300&width=400',
  8,
  0
FROM public.categories c WHERE c.name = 'Salads';

-- Insert sample menu items for Beverages
INSERT INTO public.menu_items (category_id, name, name_ar, description, description_ar, price, image_url, preparation_time, spice_level) 
SELECT 
  c.id,
  'Fresh Orange Juice',
  'عصير برتقال طازج',
  'Freshly squeezed orange juice',
  'عصير برتقال طازج معصور',
  15.00,
  '/placeholder.svg?height=300&width=400',
  5,
  0
FROM public.categories c WHERE c.name = 'Beverages';

INSERT INTO public.menu_items (category_id, name, name_ar, description, description_ar, price, image_url, preparation_time, spice_level) 
SELECT 
  c.id,
  'Arabic Tea',
  'شاي عربي',
  'Traditional Arabic tea with mint',
  'شاي عربي تقليدي بالنعناع',
  8.00,
  '/placeholder.svg?height=300&width=400',
  3,
  0
FROM public.categories c WHERE c.name = 'Beverages';

INSERT INTO public.menu_items (category_id, name, name_ar, description, description_ar, price, image_url, preparation_time, spice_level) 
SELECT 
  c.id,
  'Turkish Coffee',
  'قهوة تركية',
  'Traditional Turkish coffee',
  'قهوة تركية تقليدية',
  12.00,
  '/placeholder.svg?height=300&width=400',
  5,
  0
FROM public.categories c WHERE c.name = 'Beverages';

INSERT INTO public.menu_items (category_id, name, name_ar, description, description_ar, price, image_url, preparation_time, spice_level) 
SELECT 
  c.id,
  'Lemonade',
  'ليمونادة',
  'Fresh lemonade with mint',
  'ليمونادة طازجة بالنعناع',
  12.00,
  '/placeholder.svg?height=300&width=400',
  3,
  0
FROM public.categories c WHERE c.name = 'Beverages';

-- Insert sample menu items for Desserts
INSERT INTO public.menu_items (category_id, name, name_ar, description, description_ar, price, image_url, preparation_time, spice_level) 
SELECT 
  c.id,
  'Baklava',
  'بقلاوة',
  'Layers of phyllo pastry with nuts and honey',
  'طبقات من عجينة الفيلو بالمكسرات والعسل',
  22.00,
  '/placeholder.svg?height=300&width=400',
  5,
  0
FROM public.categories c WHERE c.name = 'Desserts';

INSERT INTO public.menu_items (category_id, name, name_ar, description, description_ar, price, image_url, preparation_time, spice_level) 
SELECT 
  c.id,
  'Knafeh',
  'كنافة',
  'Traditional cheese pastry with syrup',
  'معجنات الجبن التقليدية بالشراب',
  25.00,
  '/placeholder.svg?height=300&width=400',
  8,
  0
FROM public.categories c WHERE c.name = 'Desserts';

INSERT INTO public.menu_items (category_id, name, name_ar, description, description_ar, price, image_url, preparation_time, spice_level) 
SELECT 
  c.id,
  'Muhallabia',
  'مهلبية',
  'Creamy milk pudding with rose water',
  'مهلبية كريمية بماء الورد',
  18.00,
  '/placeholder.svg?height=300&width=400',
  3,
  0
FROM public.categories c WHERE c.name = 'Desserts';
