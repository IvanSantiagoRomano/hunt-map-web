import styled from 'styled-components'

const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.8);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
`

const ModalContent = styled.div`
  background-color: #1a1a1a;
  border: 2px solid #8b4513;
  border-radius: 8px;
  padding: 24px;
  max-width: 600px;
  max-height: 80vh;
  overflow-y: auto;
  color: white;
`

const ModalHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
`

const ModalTitle = styled.h2`
  margin: 0;
  color: #ff6b35;
  font-size: 1.5rem;
`

const CloseButton = styled.button`
  background-color: #8b4513;
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 1rem;
  transition: background-color 0.3s;

  &:hover {
    background-color: #654321;
  }
`

const SpawnImage = styled.img`
  width: 100%;
  height: auto;
  border-radius: 4px;
  margin-bottom: 16px;
`

const Description = styled.p`
  font-size: 1rem;
  line-height: 1.6;
  color: #ccc;
`

function SpawnDetailModal({ spawn, onClose }) {
  if (!spawn) return null

  return (
    <ModalOverlay onClick={onClose}>
      <ModalContent onClick={(e) => e.stopPropagation()}>
        <ModalHeader>
          <ModalTitle>{spawn.compound}</ModalTitle>
          <CloseButton onClick={onClose}>Cerrar</CloseButton>
        </ModalHeader>
        <SpawnImage 
          src={spawn.image_path}
          alt={spawn.description}
        />
        <Description>{spawn.description}</Description>
      </ModalContent>
    </ModalOverlay>
  )
}

export default SpawnDetailModal
