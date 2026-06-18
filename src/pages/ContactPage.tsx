import { useForm } from '@tanstack/react-form'
import { Mail, MapPin, Phone } from 'lucide-react'
import { Button } from '../components/Button'
import { SectionTitle } from '../components/SectionTitle'

const validateRequired = (value: string) => (value.trim().length < 2 ? 'Ez a mező kötelező.' : undefined)
const validateEmail = (value: string) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? undefined : 'Adj meg egy érvényes email címet.')

export const ContactPage = () => {
    const form = useForm({
        defaultValues: {
            fullName: '',
            email: '',
            message: '',
        },
        onSubmit: async ({ value, formApi }) => {
            alert(`Köszönjük, ${value.fullName}! Az üzeneted rögzítettük.`)
            formApi.reset()
        },
    })

    return (
        <div className="page-shell py-8 sm:py-10 lg:py-14">
            <section className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
                <div className="panel p-8">
                    <SectionTitle title="Kapcsolat" subtitle="Ajánlatkéréshez vagy ügyfélszolgálati kérdéshez töltsd ki az űrlapot." />
                    <div className="mt-8 space-y-4 text-sm text-slate-600 dark:text-slate-300">
                        <div className="flex items-center gap-3"><Mail className="h-5 w-5 text-brand-600" /> hello@novamarket.hu</div>
                        <div className="flex items-center gap-3"><Phone className="h-5 w-5 text-brand-600" /> +36 30 555 1212</div>
                        <div className="flex items-center gap-3"><MapPin className="h-5 w-5 text-brand-600" /> Szeged, Magyarország</div>
                    </div>
                </div>

                <div className="panel p-8">
                    <form
                        onSubmit={(event) => {
                            event.preventDefault()
                            event.stopPropagation()
                            void form.handleSubmit()
                        }}
                        className="space-y-5"
                    >
                        <form.Field name="fullName" validators={{ onChange: ({ value }) => validateRequired(value) }}>
                            {(field) => (
                                <div>
                                    <label htmlFor={field.name} className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200">Teljes név</label>
                                    <input
                                        id={field.name}
                                        name={field.name}
                                        value={field.state.value}
                                        onBlur={field.handleBlur}
                                        onChange={(event) => field.handleChange(event.target.value)}
                                        className="min-h-11 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none ring-0 transition focus:border-brand-500 dark:border-slate-700 dark:bg-slate-950"
                                        placeholder="Pl. Kiss Anna"
                                    />
                                    {field.state.meta.errors[0] && <p className="mt-2 text-sm text-rose-500">{field.state.meta.errors[0]}</p>}
                                </div>
                            )}
                        </form.Field>

                        <form.Field name="email" validators={{ onChange: ({ value }) => validateEmail(value) }}>
                            {(field) => (
                                <div>
                                    <label htmlFor={field.name} className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200">Email cím</label>
                                    <input
                                        id={field.name}
                                        name={field.name}
                                        value={field.state.value}
                                        onBlur={field.handleBlur}
                                        onChange={(event) => field.handleChange(event.target.value)}
                                        className="min-h-11 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none ring-0 transition focus:border-brand-500 dark:border-slate-700 dark:bg-slate-950"
                                        placeholder="anna@email.hu"
                                    />
                                    {field.state.meta.errors[0] && <p className="mt-2 text-sm text-rose-500">{field.state.meta.errors[0]}</p>}
                                </div>
                            )}
                        </form.Field>

                        <form.Field name="message" validators={{ onChange: ({ value }) => validateRequired(value) }}>
                            {(field) => (
                                <div>
                                    <label htmlFor={field.name} className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200">Üzenet</label>
                                    <textarea
                                        id={field.name}
                                        name={field.name}
                                        rows={5}
                                        value={field.state.value}
                                        onBlur={field.handleBlur}
                                        onChange={(event) => field.handleChange(event.target.value)}
                                        className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-brand-500 dark:border-slate-700 dark:bg-slate-950"
                                        placeholder="Miben segíthetünk?"
                                    />
                                    {field.state.meta.errors[0] && <p className="mt-2 text-sm text-rose-500">{field.state.meta.errors[0]}</p>}
                                </div>
                            )}
                        </form.Field>

                        <form.Subscribe selector={(state) => [state.canSubmit, state.isSubmitting]}>
                            {([canSubmit, isSubmitting]) => (
                                <Button type="submit" fullWidth disabled={!canSubmit}>
                                    {isSubmitting ? 'Küldés...' : 'Üzenet küldése'}
                                </Button>
                            )}
                        </form.Subscribe>
                    </form>
                </div>
            </section>
        </div>
    )
}