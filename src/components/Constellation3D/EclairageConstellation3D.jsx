export default function EclairageConstellation3D({ theme }) {
  const estClair = theme === 'clair'

  return (
    <>
      <fog attach="fog" args={[estClair ? '#f8f9fa' : '#050506', 8, 28]} />

      <ambientLight intensity={estClair ? 0.65 : 0.35} />
      <pointLight position={[4, 6, 6]} intensity={estClair ? 1.5 : 1.15} color={estClair ? '#dc2626' : '#ef4444'} />
      <pointLight position={[-5, -3, 4]} intensity={estClair ? 0.6 : 0.35} color={estClair ? '#333333' : '#ffffff'} />
    </>
  )
}
