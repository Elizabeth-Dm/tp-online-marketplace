
import { useEffect, useRef, useState } from "preact/hooks";
import type {
  ProductKind,
  CreateProductRequest,
  EditProductRequest,
  ProductData,
} from "../../types.gen";
import { Header } from "../components/Header/Header";
import { AccountMenu } from "../components/AccountMenu/AccountMenu";
import { Button } from "../components/Button/Button";
import { Input } from "../components/Input/Input";
import { Textarea } from "../components/Textarea/Textarea";
import "../styles/seller.scss";
import {
  createProduct,
  editProduct,
  getSellerProducts,
} from "../api/methods/products";
import { API_BASE_URL } from "../api/client";

const KINDS: { value: ProductKind; label: string }[] = [
  { value: "collectible", label: "Коллекционное" },
  { value: "home", label: "Для дома и дачи" },
  { value: "electronic", label: "Электроника" },
  { value: "clothing", label: "Одежда" },
];

interface SelectedImage {
  file: File;
  preview: string;
}

export function ListingFormPage(_props: { path?: string }) {
  const isEdit =
    window.location.pathname.replace(/\/$/, "") === "/seller/edit";

  const id = Number(
    new URLSearchParams(window.location.search).get("id") ?? 0,
  );

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [kind, setKind] = useState<ProductKind>("collectible");
  const [dealType, setDealType] = useState<"auction" | "default">("auction");
  const [price, setPrice] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [images, setImages] = useState<SelectedImage[]>([]);
  const imageUrls = useRef<string[]>([]);

  useEffect(() => {
    if (!isEdit) return;

    if (!Number.isInteger(id) || id <= 0) {
      setError("Не удалось определить объявление");
      return;
    }

    getSellerProducts()
      .then(({ data }) => {
        const product = data.filter((val)=>val.id == id).at(0);

        if (!product) {
          setError("Объявление не найдено");
          return;
        }

        setName(product.name);
        setDescription(product.description);
        setKind(product.kind);

        if (product.type === "auction") {
          setDealType("auction");
          setPrice(String(product.lastBidPrice));
        } else {
          setDealType("default");
          setPrice(String(product.price));
        }
      })
      .catch((error) => {
        console.error("Ошибка загрузки объявления:", error);
        setError("Не удалось загрузить объявление");
      });
  }, []);

  useEffect(() => {
    return () => {
      imageUrls.current.forEach((url) => URL.revokeObjectURL(url));
      imageUrls.current = [];
    };
  }, []);

  const handleImageChange = (e: Event) => {
    const input = e.currentTarget as HTMLInputElement;
    const files = Array.from(input.files ?? []);

    const newImages: SelectedImage[] = files
      .filter((file) => file.type.startsWith("image/"))
      .map((file) => {
        const preview = URL.createObjectURL(file);
        imageUrls.current.push(preview);

        return {
          file,
          preview,
        };
      });

    setImages((previous) => [...previous, ...newImages]);

    input.value = "";
  };

  const handleRemoveImage = (index: number) => {
    const image = images[index];

    if (!image) return;

    URL.revokeObjectURL(image.preview);

    imageUrls.current = imageUrls.current.filter(
      (url) => url !== image.preview,
    );

    setImages((previous) =>
      previous.filter((_, imageIndex) => imageIndex !== index),
    );
  };

  const handleSubmit = async (e: Event) => {
    e.preventDefault();

    if (!name.trim() || !description.trim()) {
      setError("Заполните название и описание");
      return;
    }

    if ((!isEdit || dealType === "default") && !(Number(price) > 0)) {
      setError("Укажите цену больше нуля");
      return;
    }

    if (isEdit && (!Number.isInteger(id) || id <= 0)) {
      setError("Не удалось определить объявление");
      return;
    }

    setError("");
    setIsSubmitting(true);

    try {
      if (isEdit) {
        const payload: EditProductRequest = {
          name: name.trim(),
          description: description.trim(),
          price: Number(price),
        };

        await editProduct(id, payload);
      } else {
        const payload: CreateProductRequest = {
          name: name.trim(),
          description: description.trim(),
          kind,
          price: Number(price),
          photos: [],
          sellerAvatarUrl: "",
          sellerName: "Продавец",
          isAuction: dealType === "auction",
        };

        const imageFiles: Blob[] = images.map(({ file }) => file);

        await createProduct(payload, imageFiles);
      }

      // window.location.href = "/seller";
    } catch (error) {
      console.error("Ошибка сохранения объявления:", error);
      setError("Не удалось сохранить объявление. Попробуйте ещё раз.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div class="seller-page">
      <Header />

      <main class="seller">
        <div class="seller__layout">
          <AccountMenu activeItem="listings" />

          <div class="seller__content">
            <h1 class="seller__title">
              {isEdit ? "Редактирование объявления" : "Новое объявление"}
            </h1>

            <form class="seller-form" onSubmit={handleSubmit}>
              <label class="seller-form__field">
                <span>Название</span>
                <Input
                  type="text"
                  placeholder="Название товара"
                  value={name}
                  onInput={(e) => setName(e.currentTarget.value)}
                />
              </label>

              <label class="seller-form__field">
                <span>Описание</span>
                <Textarea
                  placeholder="Расскажите о товаре"
                  value={description}
                  onInput={(e) =>
                    setDescription(
                      (e.target as HTMLTextAreaElement).value,
                    )
                  }
                />
              </label>

              {!isEdit && (
                <>
                  <label class="seller-form__field">
                    <span>Категория</span>
                    <select
                      class="seller-form__select"
                      value={kind}
                      onChange={(e) =>
                        setKind(e.currentTarget.value as ProductKind)
                      }
                    >
                      {KINDS.map(({ value, label }) => (
                        <option key={value} value={value}>
                          {label}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label class="seller-form__field">
                    <span>Тип сделки</span>
                    <select
                      class="seller-form__select"
                      value={dealType}
                      onChange={(e) =>
                        setDealType(
                          e.currentTarget.value as "auction" | "default",
                        )
                      }
                    >
                      <option value="auction">Аукцион</option>
                      <option value="default">Купить сразу</option>
                    </select>
                  </label>

                  <div class="seller-form__field">
                    <span>Фотографии товара</span>

                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handleImageChange}
                    />

                    {images.length > 0 && (
                      <div
                        style={{
                          display: "flex",
                          flexWrap: "wrap",
                          gap: "12px",
                          marginTop: "12px",
                        }}
                      >
                        {images.map((image, index) => (
                          <div
                            key={image.preview}
                            style={{
                              width: "140px",
                              display: "flex",
                              flexDirection: "column",
                              gap: "6px",
                            }}
                          >
                            <img
                              src={image.preview.startsWith("blob") ? image.preview : `${API_BASE_URL}${image.preview}`}
                              alt={`Фотография товара ${index + 1}`}
                              style={{
                                width: "140px",
                                height: "110px",
                                objectFit: "cover",
                                borderRadius: "10px",
                              }}
                            />

                            <button
                              type="button"
                              onClick={() => handleRemoveImage(index)}
                              style={{
                                padding: "6px",
                                cursor: "pointer",
                              }}
                            >
                              Удалить
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </>
              )}

              {(!isEdit || dealType === "default") && (
                <label class="seller-form__field">
                  <span>
                    {dealType === "auction"
                      ? "Начальная цена, ₽"
                      : "Цена, ₽"}
                  </span>
                  <Input
                    type="number"
                    min="0"
                    placeholder="0"
                    value={price}
                    onInput={(e) => setPrice(e.currentTarget.value)}
                  />
                </label>
              )}

              {error && (
                <p class="seller-form__error">{error}</p>
              )}

              <div class="seller-form__actions">
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => (window.location.href = "/seller")}
                >
                  Отмена
                </Button>

                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting
                    ? "Сохранение..."
                    : isEdit
                      ? "Сохранить"
                      : "Создать"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}
