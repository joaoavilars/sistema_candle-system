import { useState, useEffect } from 'react'
import styled from 'styled-components'

const ModalBackdrop = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0,0,0,0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
`

const ImageContainer = styled.div`
  display: flex;
  justify-content: center;
  margin-bottom: 20px;
`

const Thumbnail = styled.img`
  max-width: 128px;
  max-height: 128px;
  cursor: pointer;
  border-radius: 4px;
  object-fit: cover;
`

const FullSizeImage = styled.img`
  max-width: 100%;
  max-height: 80vh;
  cursor: pointer;
  border-radius: 4px;
  object-fit: contain;
`

const ModalContent = styled.div`
  background: ${({ theme }) => theme.colors.primary};
  padding: 20px;
  border-radius: 8px;
  width: 500px;
  max-width: 90%;
  border: 1px solid ${({ theme }) => theme.colors.border};
`

const FormTitle = styled.h2`
  margin-bottom: 20px;
  color: ${({ theme }) => theme.colors.text};
`

const FormGroup = styled.div`
  margin-bottom: 15px;
`

const Label = styled.label`
  display: block;
  margin-bottom: 5px;
  color: ${({ theme }) => theme.colors.text};
`

const Input = styled.input`
  width: 100%;
  padding: 8px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 4px;
  background: ${({ theme }) => theme.colors.secondary};
  color: ${({ theme }) => theme.colors.text};
`

const ButtonGroup = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 20px;
`

const Button = styled.button`
  padding: 8px 16px;
  border-radius: 4px;
  cursor: pointer;
`

const SaveButton = styled(Button)`
  background: ${({ theme }) => theme.colors.accent};
  color: white;
  border: none;
`

const CancelButton = styled(Button)`
  background: transparent;
  border: 1px solid ${({ theme }) => theme.colors.border};
  color: ${({ theme }) => theme.colors.text};
`

const StockForm = ({ item, onSave, onCancel }) => {
  const [formData, setFormData] = useState(item || {
    name: '',
    supplier: '',
    quantity: 0,
    cost: 0,
    shipping: 0,
    image: ''
  })
  const [imageUrl, setImageUrl] = useState('')

  useEffect(() => {
    const processImage = async () => {
      try {
        if (formData.image) {
          const url = await getImageUrl(formData.image)
          setImageUrl(url)
        }
      } catch (error) {
        console.error('Error processing image:', error)
        setImageUrl('#')
      }
    }
    processImage()
  }, [formData.image])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

    const handleSubmit = async (e) => {
        e.preventDefault()

        let imageData = ''
        if (formData.image instanceof File) {
            // Convert File to base64 string
            imageData = await new Promise((resolve) => {
                const reader = new FileReader()
                reader.readAsDataURL(formData.image)
                reader.onload = () => resolve(reader.result)
            })
        } else if (formData.image) {
            imageData = formData.image
        }

        const payload = {
            ...formData,
            quantity: parseInt(formData.quantity),
            cost: parseFloat(formData.cost),
            shipping: parseFloat(formData.shipping),
            image: imageData
        }

    try {
      const url = payload.id
        ? `http://localhost:8080/api/stock/${payload.id}`
        : 'http://localhost:8080/api/stock'

      const method = payload.id ? 'PUT' : 'POST'

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      })

      if (response.ok) {
        onSave(payload)
      } else {
        console.error('Failed to save item')
        alert('Erro ao salvar item')
      }
    } catch (error) {
      console.error('Error saving item:', error)
      alert('Erro de conexão')
    }
  }

  const getImageUrl = async (image) => {
    try {
      // If image is a File object, convert to base64 first
      if (image instanceof File) {
        image = await new Promise((resolve) => {
          const reader = new FileReader()
          reader.readAsDataURL(image)
          reader.onload = () => resolve(reader.result)
        })
      }

      if (typeof image === 'string' && image.startsWith('data:')) {
        // Create blob URL for base64 images
        const byteString = atob(image.split(',')[1])
        const mimeString = image.split(',')[0].split(':')[1].split(';')[0]
        const ab = new ArrayBuffer(byteString.length)
        const ia = new Uint8Array(ab)
        for (let i = 0; i < byteString.length; i++) {
          ia[i] = byteString.charCodeAt(i)
        }
        const blob = new Blob([ab], { type: mimeString })
        return URL.createObjectURL(blob)
      }
      return image
    } catch (error) {
      console.error('Error processing image:', error)
      return '#'
    }
  }

  return (
    <ModalBackdrop onClick={onCancel}>
      <ModalContent onClick={(e) => e.stopPropagation()}>
        {formData.image && (
          <ImageContainer>
            <a href={imageUrl} target="_blank" rel="noopener noreferrer">
              <Thumbnail src={formData.image} />
            </a>
          </ImageContainer>
        )}
        <FormTitle>{item ? 'Editar Item' : 'Adicionar Item'}</FormTitle>
        <form onSubmit={handleSubmit}>
          <FormGroup>
            <Label>Foto do Item</Label>
            <Input
              type="file"
              accept="image/*"
              onChange={(e) => setFormData(prev => ({ ...prev, image: e.target.files[0] }))}
            />
          </FormGroup>

          <FormGroup>
            <Label>Nome do Item</Label>
            <Input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </FormGroup>

          <FormGroup>
            <Label>Fornecedor</Label>
            <Input
              type="text"
              name="supplier"
              value={formData.supplier}
              onChange={handleChange}
              required
            />
          </FormGroup>

          <FormGroup>
            <Label>Quantidade em Estoque</Label>
            <Input
              type="number"
              name="quantity"
              value={formData.quantity || 0}
              onChange={handleChange}
              min="0"
              required
            />
          </FormGroup>

          <FormGroup>
            <Label>Preço de Custo (R$)</Label>
            <Input
              type="number"
              name="cost"
              value={formData.cost || 0}
              onChange={handleChange}
              step="0.01"
              min="0"
              required
            />
          </FormGroup>

          <FormGroup>
            <Label>Custo de Frete (R$)</Label>
            <Input
              type="number"
              name="shipping"
              value={formData.shipping || 0}
              onChange={handleChange}
              step="0.01"
              min="0"
              required
            />
          </FormGroup>

          <ButtonGroup>
            <CancelButton type="button" onClick={onCancel}>
              Cancelar
            </CancelButton>
            <SaveButton type="submit">
              Salvar
            </SaveButton>
          </ButtonGroup>
        </form>
      </ModalContent>
    </ModalBackdrop>
  )
}

export default StockForm
