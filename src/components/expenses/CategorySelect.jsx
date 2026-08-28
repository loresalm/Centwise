import { useState } from 'react';
import Select from '../ui/Select';
import Icon from '../ui/Icon';
import AddCategoryForm from './AddCategoryForm';
import { useCategories } from '../../hooks/useCategories';
import { useAuth } from '../../hooks/useAuth';
import { addCustomCategory } from '../../firebase/categoryService';
import { componentColors } from '../../constants/colors';
import { addExpenseLayout } from '../../constants/layout';

export default function CategorySelect({
  mainCategory, subCategory,
  onMainChange, onSubChange,
  mainError, subError,
}) {
  const { currentUser } = useAuth();
  const {
    mainCategories, getSubCategories, refetch,
    isCustomMain, isCustomSub, removeMainCategory, removeSubCategory,
  } = useCategories();
  const [showAddMain, setShowAddMain] = useState(false);
  const [showAddSub, setShowAddSub] = useState(false);

  const subCategories = mainCategory ? getSubCategories(mainCategory) : [];

  const handleAddMain = async (name, color) => {
    await addCustomCategory(currentUser.uid, { mainCategory: name, name, type: 'main', color });
    await refetch();
    onMainChange(name);
    setShowAddMain(false);
  };

  const handleAddSub = async (name) => {
    await addCustomCategory(currentUser.uid, { mainCategory, name, type: 'sub' });
    await refetch();
    onSubChange(name);
    setShowAddSub(false);
  };

  const handleRemoveMain = async () => {
    await removeMainCategory(mainCategory);
    onMainChange('');
    onSubChange('');
  };

  const handleRemoveSub = async () => {
    await removeSubCategory(mainCategory, subCategory);
    onSubChange('');
  };

  return (
    <div className="flex flex-col gap-3">
      <div>
        <div className="flex items-end gap-2">
          <div className="flex-1">
            <Select
              label="Category"
              value={mainCategory}
              onChange={(e) => { onMainChange(e.target.value); onSubChange(''); }}
              error={mainError}
            >
              <option value="">Select category</option>
              {mainCategories.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </Select>
          </div>
          <button
            type="button"
            onClick={() => setShowAddMain((v) => !v)}
            style={{ width: addExpenseLayout.plusButton.buttonSize, height: addExpenseLayout.plusButton.buttonSize }}
            className="
              rounded bg-bg-secondary border border-bg-tertiary
              flex items-center justify-center
              hover:border-text-secondary transition-colors shrink-0
            "
            aria-label="Add new category"
          >
            <Icon
              src="/icons/plus_icon_128.svg"
              size={addExpenseLayout.plusButton.iconSize}
              color={componentColors.AE_plus}
              alt="Add new category"
            />
          </button>
          {isCustomMain(mainCategory) && (
            <button
              type="button"
              onClick={handleRemoveMain}
              style={{ width: addExpenseLayout.plusButton.buttonSize, height: addExpenseLayout.plusButton.buttonSize }}
              className="
                rounded bg-bg-secondary border border-bg-tertiary
                flex items-center justify-center
                hover:border-text-secondary transition-colors shrink-0
              "
              aria-label="Remove category"
            >
              <Icon
                src="/icons/cancel1_icon_64.svg"
                size={addExpenseLayout.plusButton.iconSize}
                color={componentColors.AE_cancel}
                alt="Remove category"
              />
            </button>
          )}
        </div>
        {showAddMain && (
          <AddCategoryForm
            placeholder="New main category"
            existingNames={mainCategories}
            onSave={handleAddMain}
            onCancel={() => setShowAddMain(false)}
            showColorPicker
          />
        )}
      </div>

      <div>
        <div className="flex items-end gap-2">
          <div className="flex-1">
            <Select
              label="Subcategory"
              value={subCategory}
              onChange={(e) => onSubChange(e.target.value)}
              error={subError}
              disabled={!mainCategory}
            >
              <option value="">Select subcategory</option>
              {subCategories.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </Select>
          </div>
          <button
            type="button"
            onClick={() => setShowAddSub((v) => !v)}
            disabled={!mainCategory}
            style={{ width: addExpenseLayout.plusButton.buttonSize, height: addExpenseLayout.plusButton.buttonSize }}
            className="
              rounded bg-bg-secondary border border-bg-tertiary
              flex items-center justify-center
              hover:border-text-secondary transition-colors shrink-0
              disabled:opacity-40 disabled:cursor-not-allowed
            "
            aria-label="Add new subcategory"
          >
            <Icon
              src="/icons/plus_icon_128.svg"
              size={addExpenseLayout.plusButton.iconSize}
              color={componentColors.AE_plus}
              alt="Add new subcategory"
            />
          </button>
          {isCustomSub(mainCategory, subCategory) && (
            <button
              type="button"
              onClick={handleRemoveSub}
              style={{ width: addExpenseLayout.plusButton.buttonSize, height: addExpenseLayout.plusButton.buttonSize }}
              className="
                rounded bg-bg-secondary border border-bg-tertiary
                flex items-center justify-center
                hover:border-text-secondary transition-colors shrink-0
              "
              aria-label="Remove subcategory"
            >
              <Icon
                src="/icons/cancel1_icon_64.svg"
                size={addExpenseLayout.plusButton.iconSize}
                color={componentColors.AE_cancel}
                alt="Remove subcategory"
              />
            </button>
          )}
        </div>
        {showAddSub && mainCategory && (
          <AddCategoryForm
            placeholder={`New subcategory under ${mainCategory}`}
            existingNames={subCategories}
            onSave={handleAddSub}
            onCancel={() => setShowAddSub(false)}
          />
        )}
      </div>
    </div>
  );
}
