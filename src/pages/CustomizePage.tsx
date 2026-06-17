import React, { useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Check, ChevronLeft, ShoppingCart, Save } from 'lucide-react';
import { earrings, priceAdjustments, customizationOptions } from '../data/earrings';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import Button from '../components/Button';
import { Shape, Size, Color, Material, Customization } from '../types';

const CustomizePage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addItem } = useCart();
  const { showToast } = useToast();

  const baseEarring = id ? earrings.find((e) => e.id === id) : null;

  const [selectedShape, setSelectedShape] = useState<Shape>(baseEarring?.shape || 'round');
  const [selectedSize, setSelectedSize] = useState<Size>(baseEarring?.size || 'medium');
  const [selectedColor, setSelectedColor] = useState<Color>(baseEarring?.color || 'gold');
  const [selectedMaterial, setSelectedMaterial] = useState<Material>(baseEarring?.material || 'gold');
  const [customColor, setCustomColor] = useState('#FFD700');

  const calculatePriceAdjustment = (): number => {
    let adjustment = 0;
    adjustment += priceAdjustments[selectedMaterial] || 0;
    adjustment += priceAdjustments[selectedSize] || 0;
    adjustment += priceAdjustments[selectedShape] || 0;
    if (selectedColor === 'custom') adjustment += 30;
    return adjustment;
  };

  const priceAdjustment = calculatePriceAdjustment();
  const basePrice = baseEarring?.price || 150;
  const finalPrice = basePrice + priceAdjustment;

  const customization: Customization = {
    shape: selectedShape,
    size: selectedSize,
    color: selectedColor,
    material: selectedMaterial,
    customColor: selectedColor === 'custom' ? customColor : undefined,
    priceAdjustment,
  };

  const previewStyle = useMemo(() => {
    const colorMap: Record<string, string> = {
      gold: '#FFD700',
      silver: '#C0C0C0',
      'rose-gold': '#B76E79',
      black: '#333333',
      custom: customColor,
    };
    return {
      backgroundColor: colorMap[selectedColor] || '#FFD700',
      boxShadow: `0 0 30px ${colorMap[selectedColor] || '#FFD700'}40`,
    };
  }, [selectedColor, customColor]);

  const shapeStyle = useMemo(() => {
    const shapes: Record<Shape, string> = {
      round: 'rounded-full',
      heart: 'rounded-[50%_50%_50%_50%/60%_60%_40%_40%]',
      oval: 'rounded-[50%]',
      floral: 'rounded-[30%_70%_70%_30%/30%_30%_70%_70%]',
      geometric: 'rounded-none',
      custom: 'rounded-lg',
    };
    return shapes[selectedShape] || '';
  }, [selectedShape]);

  const handleAddToCart = () => {
    if (baseEarring) {
      addItem(baseEarring, customization);
      showToast('Customized earring added to cart!', 'success');
      navigate('/cart');
    }
  };

  const handleSaveDesign = () => {
    showToast('Design saved to your profile!', 'success');
  };

  if (id && !baseEarring) {
    return (
      <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-neutral-800 dark:text-white mb-4">
            Product Not Found
          </h2>
          <Button onClick={() => navigate('/shop')}>Back to Shop</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900 pt-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-neutral-600 dark:text-neutral-400 hover:text-amber-600 mb-6"
        >
          <ChevronLeft className="w-4 h-4" />
          Back
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Preview */}
          <div className="space-y-6">
            <div className="sticky top-24">
              <h1 className="text-3xl font-serif font-bold text-neutral-800 dark:text-white mb-6">
                Customize Your {baseEarring?.name || 'Dream Earring'}
              </h1>

              {/* Live Preview */}
              <div className="relative aspect-square bg-gradient-to-br from-neutral-100 to-neutral-200 dark:from-neutral-800 dark:to-neutral-700 rounded-2xl flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div
                    className={`w-48 h-48 transition-all duration-500 ${shapeStyle}`}
                    style={previewStyle}
                  >
                    <div className="w-full h-full flex items-center justify-center">
                      {selectedShape === 'heart' && (
                        <svg viewBox="0 0 24 24" className="w-24 h-24 text-white/80" fill="currentColor">
                          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                        </svg>
                      )}
                      {selectedShape === 'round' && (
                        <div className="w-16 h-16 bg-white/30 rounded-full" />
                      )}
                      {selectedShape === 'oval' && (
                        <div className="w-20 h-12 bg-white/30 rounded-[50%]" />
                      )}
                      {selectedShape === 'floral' && (
                        <div className="w-16 h-16 bg-white/30 rotate-45">
                          <div className="absolute inset-0 bg-white/20 rounded-full" />
                        </div>
                      )}
                      {selectedShape === 'geometric' && (
                        <div className="w-16 h-16 bg-white/30 rotate-45" />
                      )}
                    </div>
                  </div>
                </div>

                {/* Size indicator */}
                <div className="absolute bottom-4 left-4 px-3 py-1 bg-white/80 dark:bg-black/50 rounded-full text-sm text-neutral-600 dark:text-white">
                  Size: {selectedSize}
                </div>
              </div>

              {/* Price Display */}
              <div className="p-6 bg-white dark:bg-neutral-800 rounded-xl mt-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-neutral-600 dark:text-neutral-400">Base Price</span>
                  <span className="text-neutral-800 dark:text-white">${basePrice.toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-neutral-600 dark:text-neutral-400">Customization</span>
                  <span className={priceAdjustment > 0 ? 'text-amber-600' : 'text-neutral-800 dark:text-white'}>
                    {priceAdjustment >= 0 ? '+' : ''}{priceAdjustment.toFixed(2)}
                  </span>
                </div>
                <div className="h-px bg-neutral-200 dark:bg-neutral-700 my-3" />
                <div className="flex items-center justify-between">
                  <span className="text-lg font-semibold text-neutral-800 dark:text-white">Total</span>
                  <span className="text-2xl font-bold text-amber-600">${finalPrice.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Customization Options */}
          <div className="space-y-8">
            {/* Shape */}
            <div>
              <h3 className="text-lg font-semibold text-neutral-800 dark:text-white mb-4">Shape</h3>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
                {customizationOptions.shapes.map((shape) => (
                  <button
                    key={shape}
                    onClick={() => setSelectedShape(shape)}
                    className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all ${
                      selectedShape === shape
                        ? 'border-amber-500 bg-amber-50 dark:bg-amber-900/20'
                        : 'border-neutral-200 dark:border-neutral-700 hover:border-amber-300'
                    }`}
                  >
                    <div className={`w-8 h-8 ${
                      shape === 'round' ? 'rounded-full bg-amber-400' :
                      shape === 'heart' ? 'rounded-[50%_50%_50%_50%/60%_60%_40%_40%] bg-rose-400' :
                      shape === 'oval' ? 'rounded-[50%] bg-amber-400' :
                      shape === 'floral' ? 'rounded-[30%_70%_70%_30%/30%_30%_70%_70%] bg-pink-400' :
                      shape === 'geometric' ? 'bg-neutral-400' :
                      'rounded-lg bg-gradient-to-br from-amber-400 to-rose-400'
                    }`} />
                    <span className="text-sm text-neutral-600 dark:text-neutral-400 capitalize">{shape}</span>
                    {selectedShape === shape && (
                      <Check className="w-4 h-4 text-amber-600" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Size */}
            <div>
              <h3 className="text-lg font-semibold text-neutral-800 dark:text-white mb-4">Size</h3>
              <div className="flex gap-3">
                {customizationOptions.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`flex-1 p-4 rounded-xl border-2 transition-all ${
                      selectedSize === size
                        ? 'border-amber-500 bg-amber-50 dark:bg-amber-900/20'
                        : 'border-neutral-200 dark:border-neutral-700 hover:border-amber-300'
                    }`}
                  >
                    <span className="text-sm font-medium text-neutral-800 dark:text-white capitalize">{size}</span>
                    <p className="text-xs text-neutral-500 mt-1">
                      {size === 'small' ? '0.5 - 1 inch' : size === 'medium' ? '1 - 2 inches' : '2+ inches'}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            {/* Color */}
            <div>
              <h3 className="text-lg font-semibold text-neutral-800 dark:text-white mb-4">Color</h3>
              <div className="flex flex-wrap gap-3">
                {customizationOptions.colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`relative p-3 rounded-xl border-2 transition-all ${
                      selectedColor === color
                        ? 'border-amber-500'
                        : 'border-neutral-200 dark:border-neutral-700 hover:border-amber-300'
                    }`}
                  >
                    <div
                      className={`w-8 h-8 rounded-full ${
                        color === 'gold' ? 'bg-amber-500' :
                        color === 'silver' ? 'bg-neutral-400' :
                        color === 'rose-gold' ? 'bg-rose-400' :
                        color === 'black' ? 'bg-neutral-800' :
                        'bg-gradient-to-br from-red-500 via-blue-500 to-green-500'
                      }`}
                    />
                    <span className="block text-xs text-neutral-600 dark:text-neutral-400 mt-1 capitalize">
                      {color.replace('-', ' ')}
                    </span>
                    {selectedColor === color && (
                      <div className="absolute -top-1 -right-1 p-0.5 bg-amber-500 rounded-full">
                        <Check className="w-3 h-3 text-white" />
                      </div>
                    )}
                  </button>
                ))}
              </div>
              {selectedColor === 'custom' && (
                <div className="mt-4">
                  <label className="block text-sm text-neutral-600 dark:text-neutral-400 mb-2">
                    Choose your custom color
                  </label>
                  <input
                    type="color"
                    value={customColor}
                    onChange={(e) => setCustomColor(e.target.value)}
                    className="w-20 h-10 rounded-lg cursor-pointer border-2 border-neutral-200"
                  />
                </div>
              )}
            </div>

            {/* Material */}
            <div>
              <h3 className="text-lg font-semibold text-neutral-800 dark:text-white mb-4">Material</h3>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
                {customizationOptions.materials.map((material) => (
                  <button
                    key={material}
                    onClick={() => setSelectedMaterial(material)}
                    className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all ${
                      selectedMaterial === material
                        ? 'border-amber-500 bg-amber-50 dark:bg-amber-900/20'
                        : 'border-neutral-200 dark:border-neutral-700 hover:border-amber-300'
                    }`}
                  >
                    <span className="text-sm text-neutral-600 dark:text-neutral-400 capitalize">
                      {material.replace('-', ' ')}
                    </span>
                    <span className="text-xs text-neutral-500">
                      +${(priceAdjustments[material] || 0).toFixed(0)}
                    </span>
                    {selectedMaterial === material && (
                      <Check className="w-4 h-4 text-amber-600" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Summary */}
            <div className="p-6 bg-white dark:bg-neutral-800 rounded-xl">
              <h3 className="font-semibold text-neutral-800 dark:text-white mb-4">Your Customization</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-neutral-600 dark:text-neutral-400">Shape:</span>
                  <span className="text-neutral-800 dark:text-white capitalize">{selectedShape}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-600 dark:text-neutral-400">Size:</span>
                  <span className="text-neutral-800 dark:text-white capitalize">{selectedSize}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-600 dark:text-neutral-400">Color:</span>
                  <span className="text-neutral-800 dark:text-white capitalize">{selectedColor.replace('-', ' ')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-600 dark:text-neutral-400">Material:</span>
                  <span className="text-neutral-800 dark:text-white capitalize">{selectedMaterial.replace('-', ' ')}</span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-4">
              <Button variant="outline" onClick={handleSaveDesign} className="flex-1">
                <Save className="w-5 h-5 mr-2" />
                Save Design
              </Button>
              <Button onClick={handleAddToCart} className="flex-1">
                <ShoppingCart className="w-5 h-5 mr-2" />
                Add to Cart
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomizePage;
